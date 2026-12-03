import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

const shipmentStatuses = [
  "Perlu Disiapkan",
  "Sedang Disiapkan",
  "Diserahkan ke Kurir",
  "Dalam Pengiriman",
  "Terkirim",
];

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
      const showDelivered = req.query?.delivered === "true";
      let query = supabase.from("customer_orders")
        .select("id, order_code, customer_name, customer_phone, delivery_address, shipping_method, payment_method, payment_status, delivery_status, tracking_number, created_at, items:customer_order_items(medicine_name, quantity)")
        .or("payment_status.eq.paid,payment_method.eq.Cash")
        .neq("payment_status", "cancelled");
      query = showDelivered
        ? query.eq("delivery_status", "Terkirim")
        : query.neq("delivery_status", "Terkirim");
      const { data, error } = await query
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return reply(res, 200, { orders: data });
    }

    const { orderId, deliveryStatus, trackingNumber } = req.body || {};
    if (typeof orderId !== "string") {
      return reply(res, 400, { error: "Order ID is invalid." });
    }
    if (!shipmentStatuses.includes(deliveryStatus)) {
      return reply(res, 400, { error: "Delivery status is invalid." });
    }
    if (typeof trackingNumber !== "string" || trackingNumber.trim().length > 100) {
      return reply(res, 400, { error: "Tracking number is invalid." });
    }

    const { data, error } = await supabase.from("customer_orders")
      .update({
        delivery_status: deliveryStatus,
        tracking_number: trackingNumber.trim() || null,
      })
      .eq("id", orderId)
      .or("payment_status.eq.paid,payment_method.eq.Cash")
      .neq("payment_status", "cancelled")
      .select("id, order_code, delivery_status, tracking_number")
      .maybeSingle();
    if (error) throw error;
    if (!data) return reply(res, 404, { error: "Pesanan tidak ditemukan atau belum memenuhi syarat pengiriman." });
    return reply(res, 200, { order: data });
  } catch (error) {
    console.error("Admin shipment update failed:", error.message);
    return reply(res, 503, { error: "Shipment service is unavailable." });
  }
}
