import {
  clearSessionCookie,
  readSession,
  secureCompare,
  setSessionCookie,
} from "../lib/session.js";
import { createSupabaseAuthClient } from "../lib/supabase.js";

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
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (cleanName.length < 1 || cleanName.length > 100 || !cleanEmail.includes("@")
      || typeof password !== "string" || password.length < 8) {
      return reply(res, 400, { error: "Nama, email, atau password tidak valid. Password minimal 8 karakter." });
    }

    try {
      const { data, error } = await createSupabaseAuthClient().auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { full_name: cleanName } },
      });
      if (error) {
        console.error("Registration failed:", error.message);
        const clientError = error.status >= 400 && error.status < 500;
        return reply(res, clientError ? error.status : 503, {
          error: clientError
            ? "Pendaftaran gagal. Periksa email dan ketentuan password Supabase."
            : "Layanan pendaftaran sedang tidak tersedia.",
        });
      }

      if (!data.session) {
        return reply(res, 201, {
          role: null,
          requiresEmailConfirmation: true,
          message: "Akun berhasil dibuat. Silakan cek email dan verifikasi sebelum login.",
        });
      }

      setSessionCookie(req, res, "customer", data.user.id);
      return reply(res, 201, { role: "customer" });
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

  const cleanEmail = typeof username === "string" ? username.trim().toLowerCase() : "";
  if (!cleanEmail.includes("@") || typeof password !== "string") {
    return reply(res, 401, { error: "Email/username atau password salah." });
  }

  try {
    const { data, error } = await createSupabaseAuthClient().auth.signInWithPassword({
      email: cleanEmail,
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
