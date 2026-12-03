import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method not allowed." });
  }
  if (!requireRole(req, res, "admin")) return;

  const adjustments = req.body?.adjustments;
  if (!Array.isArray(adjustments) || adjustments.length < 1 || adjustments.length > 100) {
    return reply(res, 400, { error: "Stock adjustments are invalid." });
  }

  const validAdjustments = adjustments.map((entry) => {
    const adjustment = {
      id: Number(entry.id),
      delta: Number(entry.delta),
    };
    if (entry.expiryDate !== undefined) adjustment.expiry_date = entry.expiryDate;
    return adjustment;
  });
  if (validAdjustments.some((entry) =>
    !Number.isSafeInteger(entry.id) || entry.id <= 0 ||
    !Number.isSafeInteger(entry.delta) || entry.delta === 0 || Math.abs(entry.delta) > 1000000 ||
    (entry.expiry_date !== undefined && !isValidDate(entry.expiry_date)),
  )) {
    return reply(res, 400, { error: "Stock adjustments must contain a valid medicine ID, nonzero integer delta, and optional ISO expiry date." });
  }

  try {
    const { data, error } = await getSupabaseAdmin().rpc("adjust_medicine_stock", {
      p_adjustments: validAdjustments,
    });
    if (error) {
      if (error.message.includes("Insufficient stock") || error.message.includes("Medicine not found")) {
        return reply(res, 409, { error: error.message });
      }
      throw error;
    }
    return reply(res, 200, { medicines: data });
  } catch (error) {
    console.error("Stock adjustment failed:", error.message);
    return reply(res, 503, { error: "Stock service is unavailable." });
  }
}
