import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  if (!["GET", "PATCH"].includes(req.method)) {
    res.setHeader("Allow", "GET, PATCH");
    return reply(res, 405, { error: "Method not allowed." });
  }
  if (!requireRole(req, res, "admin")) return;

  try {
    const supabase = getSupabaseAdmin();
    if (req.method === "GET") {
      const { data, error } = await supabase.from("customer_orders")
        .select("id, order_code, customer_name, customer_phone, total_amount, payment_method, payment_status, payment_reported_at, created_at")
        .neq("payment_status", "paid")
        .neq("payment_status", "cancelled")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return reply(res, 200, { orders: data });
    }

    const orderId = req.body?.orderId;
    const action = req.body?.action === undefined ? "confirm" : req.body.action;
    if (typeof orderId !== "string") return reply(res, 400, { error: "Order ID is invalid." });
    if (!["confirm", "reject"].includes(action)) {
      return reply(res, 400, { error: "Payment action is invalid." });
    }

    if (action === "reject") {
      const { data, error } = await supabase.from("customer_orders")
        .update({ payment_status: "rejected", paid_at: null })
        .eq("id", orderId)
        .eq("payment_status", "reported_paid")
        .select("id, order_code, payment_status")
        .maybeSingle();
      if (error) throw error;
      if (!data) return reply(res, 404, { error: "Pembayaran belum dilaporkan atau sudah diperbarui." });
      return reply(res, 200, { order: data });
    }

    const { data, error } = await supabase.from("customer_orders")
      .update({
        payment_status: "paid",
        paid_at: new Date().toISOString(),
        delivery_status: "Perlu Disiapkan",
      })
      .eq("id", orderId)
      .in("payment_status", ["unpaid", "reported_paid"])
      .select("id, order_code, payment_status, paid_at")
      .maybeSingle();
    if (error) throw error;
    if (!data) return reply(res, 404, { error: "Pesanan belum ditemukan atau sudah lunas." });
    return reply(res, 200, { order: data });
  } catch (error) {
    console.error("Admin payment update failed:", error.message);
    return reply(res, 503, { error: "Payment service is unavailable." });
  }
}
