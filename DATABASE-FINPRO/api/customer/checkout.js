import { createHash, randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method not allowed." });
  }
  if (!requireRole(req, res, "customer")) return;

  const body = req.body || {};
  const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
  const customerPhone = typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
  const deliveryAddress = typeof body.deliveryAddress === "string" ? body.deliveryAddress.trim() : "";
  const shippingMethod = body.shippingMethod;
  const paymentMethod = body.paymentMethod;

  if (!customerName || customerName.length > 100) return reply(res, 400, { error: "Nama customer wajib diisi." });
  if (!/^\d{7,15}$/.test(customerPhone)) return reply(res, 400, { error: "Nomor HP harus berisi 7–15 angka." });
  if (!deliveryAddress || deliveryAddress.length > 500) return reply(res, 400, { error: "Alamat pengiriman wajib diisi." });
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) {
    return reply(res, 400, { error: "Keranjang belanja tidak valid." });
  }

  const items = body.items.map((item) => ({
    id: Number(item.id),
    quantity: Number(item.quantity),
  }));
  if (items.some((item) =>
    !Number.isSafeInteger(item.id) || item.id <= 0 || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 100,
  )) {
    return reply(res, 400, { error: "Jumlah atau pilihan obat tidak valid." });
  }
  if (new Set(items.map((item) => item.id)).size !== items.length) {
    return reply(res, 400, { error: "Obat yang sama tidak boleh muncul lebih dari sekali di keranjang." });
  }

  const paymentToken = randomBytes(32).toString("base64url");
  const paymentTokenHash = createHash("sha256").update(paymentToken).digest("hex");

  try {
    const { data, error } = await getSupabaseAdmin().rpc("create_customer_order", {
      p_customer_name: customerName,
      p_customer_phone: customerPhone,
      p_delivery_address: deliveryAddress,
      p_shipping_method: shippingMethod,
      p_payment_method: paymentMethod,
      p_payment_token_hash: paymentTokenHash,
      p_items: items,
    });

    if (error) {
      if (/Insufficient stock|Medicine not found|Invalid checkout/i.test(error.message)) {
        return reply(res, 409, { error: error.message });
      }
      throw error;
    }

    return reply(res, 201, {
      order: data,
      paymentToken,
      paymentInstructions: paymentMethod === "Cash"
        ? "Pembayaran tunai dilakukan kepada kurir saat pesanan diterima."
        : "Hubungi admin apotek untuk mendapatkan instruksi pembayaran manual.",
    });
  } catch (error) {
    console.error("Customer checkout failed:", error.message);
    return reply(res, 503, { error: "Checkout tidak dapat diproses saat ini." });
  }
}
