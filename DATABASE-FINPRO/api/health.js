import { getSupabaseAdmin } from "../lib/supabase.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  try {
    const { error } = await getSupabaseAdmin().from("medicines").select("id").limit(1);
    if (error) {
      console.error("Supabase health check failed:", error.message);
      return res.status(503).json({ ok: false, error: "Database unavailable or schema not installed." });
    }
    return res.status(200).json({ ok: true, database: "connected" });
  } catch (error) {
    console.error("Supabase health check failed:", error.message);
    return res.status(503).json({ ok: false, error: "Backend database is not configured." });
  }
}
