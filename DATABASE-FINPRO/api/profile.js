import { requireRole } from "../lib/session.js";
import { getSupabaseAdmin } from "../lib/supabase.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function getCustomerSession(req, res) {
  const session = requireRole(req, res, "customer");
  if (!session) return null;

  if (typeof session.userId !== "string") {
    reply(res, 401, { error: "Silakan login kembali untuk mengelola profil." });
    return null;
  }

  return session;
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return reply(res, 405, { error: "Method not allowed." });
  }

  const session = getCustomerSession(req, res);
  if (!session) return;

  try {
    const supabase = getSupabaseAdmin();

    if (req.method === "GET") {
      const [{ data: profile, error: profileError }, { data: authData, error: authError }] = await Promise.all([
        supabase.from("profiles").select("full_name").eq("id", session.userId).maybeSingle(),
        supabase.auth.admin.getUserById(session.userId),
      ]);
      if (profileError) throw profileError;
      if (authError) throw authError;
      if (!profile || !authData.user) return reply(res, 404, { error: "Profil tidak ditemukan." });

      return reply(res, 200, {
        profile: {
          fullName: profile.full_name,
          email: authData.user.email || "",
        },
      });
    }

    const fullName = typeof req.body?.fullName === "string" ? req.body.fullName.trim() : "";
    if (fullName.length < 1 || fullName.length > 100) {
      return reply(res, 400, { error: "Nama lengkap harus berisi 1 sampai 100 karakter." });
    }

    const { data: profile, error } = await supabase.from("profiles")
      .update({ full_name: fullName })
      .eq("id", session.userId)
      .select("full_name")
      .maybeSingle();
    if (error) throw error;
    if (!profile) return reply(res, 404, { error: "Profil tidak ditemukan." });

    return reply(res, 200, { profile: { fullName: profile.full_name } });
  } catch (error) {
    console.error("Profile request failed:", error.message);
    return reply(res, 503, { error: "Profil tidak dapat dimuat atau disimpan saat ini." });
  }
}
