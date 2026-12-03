import { createHash } from "node:crypto";
import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method not allowed." });
  }
  if (!requireRole(req, res, "customer")) return;

  const body = req.body || {};

  try {
    const supabase = getSupabaseAdmin();
    if (body.action === "reportPaid") {
      const { orderId, paymentToken } = body;
      if (typeof orderId !== "string" || typeof paymentToken !== "string" || paymentToken.length < 32) {
        return reply(res, 400, { error: "Payment request is invalid." });
      }

      const { data, error } = await supabase.from("customer_orders")
        .update({ payment_status: "reported_paid", payment_reported_at: new Date().toISOString() })
        .eq("id", orderId)
        .eq("payment_token_hash", hashToken(paymentToken))
        .in("payment_status", ["unpaid", "rejected"])
        .select("id, order_code, payment_status")
        .maybeSingle();
      if (error) throw error;
      if (!data) return reply(res, 404, { error: "Pesanan tidak ditemukan atau sudah diperbarui." });
      return reply(res, 200, { order: data });
    }

    if (body.action !== "list") return reply(res, 400, { error: "Payment action is invalid." });
    if (!Array.isArray(body.tokens) || body.tokens.length > 50) {
      return reply(res, 400, { error: "Payment token list is invalid." });
    }
    const tokens = body.tokens.filter((token) => typeof token === "string" && token.length >= 32 && token.length <= 100);
    if (!tokens.length) return reply(res, 200, { orders: [] });

    const { data, error } = await supabase.from("customer_orders")
      .select("id, order_code, customer_name, customer_phone, delivery_address, shipping_method, payment_method, subtotal, shipping_fee, total_amount, payment_status, delivery_status, tracking_number, payment_reported_at, created_at, items:customer_order_items(medicine_name, quantity, unit_price, unit_cost, expiry_date, line_total)")
      .in("payment_token_hash", [...new Set(tokens.map(hashToken))])
      .order("created_at", { ascending: false });
    if (error) throw error;
    return reply(res, 200, { orders: data });
  } catch (error) {
    console.error("Customer payments lookup failed:", error.message);
    return reply(res, 503, { error: "Daftar pembayaran tidak dapat dimuat." });
  }
}
