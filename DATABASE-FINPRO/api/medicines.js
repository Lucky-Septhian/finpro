import { getSupabaseAdmin } from "../lib/supabase.js";
import { requireRole } from "../lib/session.js";

const CATEGORIES = new Set(["Analgesik", "Antibiotik", "Vitamin", "Antiseptik", "Obat Batuk"]);
const STATUSES = new Set(["Tersedia", "Stok Rendah", "Habis"]);

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function toClientMedicine(row) {
  return {
    id: Number(row.id),
    name: row.name,
    category: row.category,
    entryDate: row.entry_date,
    stock: row.stock,
    costPrice: Number(row.cost_price),
    price: Number(row.sale_price),
    expiry: row.expiry_date,
    status: row.status,
  };
}

function parseMedicine(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category = body.category;
  const entryDate = body.entryDate;
  const expiry = body.expiry;
  const stock = Number(body.stock);
  const costPrice = Number(body.costPrice);
  const price = Number(body.price);
  const status = body.status;

  if (!name || name.length > 100) return { error: "Nama obat wajib diisi (maksimal 100 karakter)." };
  if (!CATEGORIES.has(category)) return { error: "Kategori obat tidak valid." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entryDate || "") || !/^\d{4}-\d{2}-\d{2}$/.test(expiry || "")) {
    return { error: "Tanggal masuk dan tanggal kedaluwarsa wajib valid." };
  }
  if (!Number.isInteger(stock) || stock < 0) return { error: "Stok harus berupa bilangan bulat nonnegatif." };
  if (!Number.isFinite(costPrice) || costPrice < 0) return { error: "Harga beli tidak valid." };
  if (!Number.isFinite(price) || price < 0) return { error: "Harga jual tidak valid." };
  if (!STATUSES.has(status)) return { error: "Status obat tidak valid." };

  return {
    value: {
      name,
      category,
      entry_date: entryDate,
      stock,
      cost_price: costPrice,
      sale_price: price,
      expiry_date: expiry,
      status,
    },
  };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "POST", "PATCH", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, PATCH, DELETE");
    return reply(res, 405, { error: "Method not allowed." });
  }

  const session = requireRole(req, res);
  if (!session) return;

  try {
    const supabase = getSupabaseAdmin();

    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("medicines")
        .select("id, name, category, entry_date, stock, cost_price, sale_price, expiry_date, status")
        .eq("active", true)
        .order("name");
      if (error) throw error;
      return reply(res, 200, { medicines: data.map(toClientMedicine) });
    }

    if (session.role !== "admin") return reply(res, 403, { error: "Admin access required." });

    if (req.method === "DELETE") {
      const id = Number(req.query.id);
      if (!Number.isSafeInteger(id) || id <= 0) return reply(res, 400, { error: "Medicine ID is invalid." });
      const { data, error } = await supabase.from("medicines")
        .update({ active: false })
        .eq("id", id)
        .eq("active", true)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) return reply(res, 404, { error: "Medicine not found." });
      return reply(res, 200, { ok: true });
    }

    const parsed = parseMedicine(req.body || {});
    if (parsed.error) return reply(res, 400, { error: parsed.error });

    if (req.method === "POST") {
      const { data, error } = await supabase.from("medicines").insert(parsed.value)
        .select("id, name, category, entry_date, stock, cost_price, sale_price, expiry_date, status")
        .single();
      if (error) throw error;
      return reply(res, 201, { medicine: toClientMedicine(data) });
    }

    const id = Number(req.body?.id);
    if (!Number.isSafeInteger(id) || id <= 0) return reply(res, 400, { error: "Medicine ID is invalid." });
    const { data, error } = await supabase.from("medicines").update(parsed.value).eq("id", id).eq("active", true)
      .select("id, name, category, entry_date, stock, cost_price, sale_price, expiry_date, status")
      .single();
    if (error) throw error;
    return reply(res, 200, { medicine: toClientMedicine(data) });
  } catch (error) {
    console.error("Medicine API failed:", error.message);
    return reply(res, 503, { error: "Medicine service is unavailable." });
  }
}
