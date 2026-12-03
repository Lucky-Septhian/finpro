import { getSupabaseAdmin } from "../../lib/supabase.js";
import { requireRole } from "../../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function queryOrders(supabase, offset, pageSize, includeCategorySnapshot) {
  const itemFields = includeCategorySnapshot
    ? "medicine_name, medicine_category, quantity, unit_price, unit_cost, line_total"
    : "medicine_name, quantity, unit_price, unit_cost, line_total";

  return supabase.from("customer_orders")
    .select(`
      id, order_code, customer_name, customer_phone, payment_status, created_at,
      items:customer_order_items (${itemFields})
    `)
    .neq("payment_status", "cancelled")
    .order("created_at", { ascending: false })
    .range(offset, offset + pageSize - 1);
}

function isMissingCategorySnapshot(error) {
  const message = `${error.message || ""} ${error.details || ""} ${error.hint || ""}`;
  return /medicine_category/i.test(message)
    && /(column|schema cache|does not exist|could not find|not found)/i.test(message);
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return reply(res, 405, { error: "Method not allowed." });
  }
  if (!requireRole(req, res, "admin")) return;

  try {
    const supabase = getSupabaseAdmin();
    const pageSize = 500;
    const orders = [];
    let hasCategorySnapshot = true;

    for (let offset = 0; ; offset += pageSize) {
      let { data, error } = await queryOrders(supabase, offset, pageSize, hasCategorySnapshot);
      if (error && hasCategorySnapshot && isMissingCategorySnapshot(error)) {
        hasCategorySnapshot = false;
        ({ data, error } = await queryOrders(supabase, offset, pageSize, false));
      }
      if (error) throw error;

      orders.push(...data);
      if (data.length < pageSize) break;
    }

    return reply(res, 200, { orders, categorySnapshot: hasCategorySnapshot });
  } catch (error) {
    console.error("Admin reports load failed:", error.message);
    return reply(res, 503, { error: "Laporan pembelian customer tidak dapat dimuat." });
  }
}
