import {
  clearSessionCookie,
  readSession,
  secureCompare,
  setSessionCookie,
} from "../lib/session.js";
import { createSupabaseAuthClient, getSupabaseAdmin } from "../lib/supabase.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const session = readSession(req);
      if (!session) return reply(res, 401, { error: "Not signed in." });
      return reply(res, 200, { role: session.role });
    } catch (error) {
      console.error("Session check failed:", error.message);
      return reply(res, 503, { error: "Backend authentication is not configured." });
    }
  }

  if (req.method === "DELETE") {
    clearSessionCookie(req, res);
    return reply(res, 200, { ok: true });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, DELETE");
    return reply(res, 405, { error: "Method not allowed." });
  }

  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return reply(res, 503, { error: "Backend authentication is not configured." });
  }

  const { action = "login", username, fullName, email, password } = req.body || {};

  if (action === "register") {
    const cleanName = typeof fullName === "string" ? fullName.trim() : "";
    const cleanUsername = typeof username === "string" ? username.trim().toLowerCase() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const autoConfirmEmail = process.env.NODE_ENV === "development"
      && process.env.SUPABASE_AUTO_CONFIRM_EMAIL === "true";
    if (cleanName.length < 1 || cleanName.length > 100 || !/^[a-z0-9_]{3,30}$/.test(cleanUsername) || !cleanEmail.includes("@")
      || typeof password !== "string" || password.length < 8) {
      return reply(res, 400, { error: "Nama, username, email, atau password tidak valid. Username 3-30 karakter dan password minimal 8 karakter." });
    }

    try {
      const { data: existingUsername, error: usernameError } = await getSupabaseAdmin()
        .from("profiles")
        .select("id")
        .eq("username", cleanUsername)
        .maybeSingle();
      if (usernameError) throw usernameError;
      if (existingUsername) return reply(res, 409, { error: "Username sudah digunakan." });

      const { data, error } = autoConfirmEmail
        ? await getSupabaseAdmin().auth.admin.createUser({
          email: cleanEmail,
          password,
          email_confirm: true,
          user_metadata: { full_name: cleanName, username: cleanUsername },
        })
        : await createSupabaseAuthClient().auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: cleanName, username: cleanUsername } },
        });
      if (error) {
        console.error("Registration failed:", error.message);
        const clientError = error.status >= 400 && error.status < 500;
        const emailRateLimitExceeded = /email.*rate.?limit|rate.?limit.*email/i.test(error.message)
          || (error.status === 429 && !autoConfirmEmail);
        return reply(res, clientError ? error.status : 503, {
          error: emailRateLimitExceeded
            ? "Batas email Supabase tercapai. Menghapus akun tidak mereset kuota; tunggu kuota pulih atau konfigurasi SMTP sendiri."
            : clientError
              ? "Pendaftaran gagal. Periksa email dan ketentuan password Supabase."
              : "Layanan pendaftaran sedang tidak tersedia.",
        });
      }

      if (!autoConfirmEmail && !data.session) {
        return reply(res, 201, {
          requiresEmailConfirmation: true,
          message: "Akun berhasil dibuat. Silakan cek email dan verifikasi sebelum login.",
        });
      }

      if (!data.user) throw new Error("Supabase did not return the created user.");
      return reply(res, 201, {
        requiresEmailConfirmation: false,
        message: "Akun berhasil dibuat. Silakan login dengan username atau email.",
      });
    } catch (error) {
      console.error("Registration failed:", error.message);
      return reply(res, 503, { error: "Layanan pendaftaran tidak tersedia. Periksa konfigurasi Supabase." });
    }
  }

  if (action !== "login") {
    return reply(res, 400, { error: "Aksi autentikasi tidak valid." });
  }

  const adminMatches = process.env.ADMIN_USERNAME &&
    process.env.ADMIN_PASSWORD &&
    secureCompare(username, process.env.ADMIN_USERNAME) &&
    secureCompare(password, process.env.ADMIN_PASSWORD);

  if (adminMatches) {
    try {
      setSessionCookie(req, res, "admin");
      return reply(res, 200, { role: "admin" });
    } catch (error) {
      console.error("Admin login failed:", error.message);
      return reply(res, 503, { error: "Backend authentication is not configured." });
    }
  }

  const loginIdentifier = typeof username === "string" ? username.trim().toLowerCase() : "";
  if (!loginIdentifier || typeof password !== "string") {
    return reply(res, 401, { error: "Email/username atau password salah." });
  }

  try {
    let customerEmail = loginIdentifier;
    if (!loginIdentifier.includes("@")) {
      if (!/^[a-z0-9_]{3,30}$/.test(loginIdentifier)) {
        return reply(res, 401, { error: "Email/username atau password salah." });
      }

      const supabase = getSupabaseAdmin();
      const { data: profile, error: profileError } = await supabase.from("profiles")
        .select("id")
        .eq("username", loginIdentifier)
        .maybeSingle();
      if (profileError) throw profileError;
      if (!profile) return reply(res, 401, { error: "Email/username atau password salah." });

      const { data: authData, error: authError } = await supabase.auth.admin.getUserById(profile.id);
      if (authError) throw authError;
      if (!authData.user?.email) return reply(res, 401, { error: "Email/username atau password salah." });
      customerEmail = authData.user.email.toLowerCase();
    }

    const { data, error } = await createSupabaseAuthClient().auth.signInWithPassword({
      email: customerEmail,
      password,
    });
    if (error || !data.user) {
      if (error && ![400, 401, 422].includes(error.status)) {
        console.error("Customer login failed:", error.message);
        return reply(res, 503, { error: "Layanan login sedang tidak tersedia." });
      }
      return reply(res, 401, { error: "Email atau password salah." });
    }

    setSessionCookie(req, res, "customer", data.user.id);
    return reply(res, 200, { role: "customer" });
  } catch (error) {
    console.error("Customer login failed:", error.message);
    return reply(res, 503, { error: "Layanan login tidak tersedia. Periksa konfigurasi Supabase." });
  }
}
