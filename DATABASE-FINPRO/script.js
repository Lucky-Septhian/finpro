const STORAGE_KEYS = {
  medicines: "smart-medicine-stock",
  sales: "smart-medicine-sales",
  logs: "smart-medicine-inventory-log",
  customerPurchases: "smart-medicine-customer-purchases",
  auth: "smart-medicine-auth-session",
  paymentCredentials: "finpro-customer-payment-credentials",
};

const seedMedicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Analgesik", entryDate: "2026-10-01", stock: 120, costPrice: 3200, price: 8500, expiry: "2027-08-31", status: "Tersedia" },
  { id: 2, name: "Amoxicillin 500mg", category: "Antibiotik", entryDate: "2026-11-02", stock: 18, costPrice: 8200, price: 23000, expiry: "2026-12-15", status: "Stok Rendah" },
  { id: 3, name: "Vitamin C 1000mg", category: "Vitamin", entryDate: "2026-09-26", stock: 68, costPrice: 3800, price: 16000, expiry: "2027-06-22", status: "Tersedia" },
  { id: 4, name: "Betadine", category: "Antiseptik", entryDate: "2026-10-12", stock: 7, costPrice: 7000, price: 12500, expiry: "2026-10-18", status: "Stok Rendah" },
  { id: 5, name: "OBH Combi", category: "Obat Batuk", entryDate: "2026-08-15", stock: 0, costPrice: 9500, price: 18000, expiry: "2026-09-30", status: "Habis" },
  { id: 6, name: "Aspirin 80mg", category: "Analgesik", entryDate: "2026-10-09", stock: 42, costPrice: 5000, price: 11000, expiry: "2027-03-12", status: "Tersedia" },
];

const seedTransactions = [
  {
    id: "TRX-1001",
    date: "2026-11-05",
    customer: "Andi",
    total: 68000,
    items: [
      { name: "Paracetamol 500mg", category: "Analgesik", qty: 2, unitPrice: 8500, unitCost: 3200, expiry: "2027-08-31", subtotal: 17000 },
      { name: "Vitamin C 1000mg", category: "Vitamin", qty: 3, unitPrice: 16000, unitCost: 3800, expiry: "2027-06-22", subtotal: 51000 },
    ],
  },
  {
    id: "TRX-1002",
    date: "2026-11-04",
    customer: "Rina",
    total: 23000,
    items: [
      { name: "Amoxicillin 500mg", category: "Antibiotik", qty: 1, unitPrice: 23000, unitCost: 8200, expiry: "2026-12-15", subtotal: 23000 },
    ],
  },
];

const seedLogs = [
  { id: 1, type: "in", medicineName: "Paracetamol 500mg", qty: 120, date: "2026-10-01", note: "Pembelian awal" },
  { id: 2, type: "out", medicineName: "Vitamin C 1000mg", qty: 12, date: "2026-11-05", note: "Penjualan kasir" },
  { id: 3, type: "in", medicineName: "Amoxicillin 500mg", qty: 30, date: "2026-11-02", note: "Penambahan stok" },
];

const medicineTableBody = document.getElementById("medicineTableBody");
const inventoryTableBody = document.getElementById("inventoryTableBody");
const inventoryLogTableBody = document.getElementById("inventoryLogTableBody");
const lowStockList = document.getElementById("lowStockList");
const salesHistoryBody = document.getElementById("salesHistoryBody");
const monthlySalesBody = document.getElementById("monthlySalesBody");
const reportStartDate = document.getElementById("reportStartDate");
const reportEndDate = document.getElementById("reportEndDate");
const reportCategoryFilter = document.getElementById("reportCategoryFilter");
const reportFilterMessage = document.getElementById("reportFilterMessage");
const refreshReportBtn = document.getElementById("refreshReportBtn");
const reportPendingOrdersValue = document.getElementById("reportPendingOrdersValue");
const reportPendingOrdersAmount = document.getElementById("reportPendingOrdersAmount");
const reportPeriodButtons = document.querySelectorAll("[data-report-period]");
const printReportBtn = document.getElementById("printReportBtn");
const exportExcelBtn = document.getElementById("exportExcelBtn");
const exportPdfBtn = document.getElementById("exportPdfBtn");
const resetReportFiltersBtn = document.getElementById("resetReportFilters");
const reportRevenueValue = document.getElementById("reportRevenueValue");
const reportProfitValue = document.getElementById("reportProfitValue");
const reportCostValue = document.getElementById("reportCostValue");
const reportMarginValue = document.getElementById("reportMarginValue");
const reportUnitsValue = document.getElementById("reportUnitsValue");
const reportTransactionsValue = document.getElementById("reportTransactionsValue");
const addMedicineBtn = document.getElementById("addMedicineBtn");
const restockBtn = document.getElementById("restockBtn");
const medicineForm = document.getElementById("medicineForm");
const medicineFormTitle = document.getElementById("medicineFormTitle");
const closeMedicineFormBtn = document.getElementById("closeMedicineFormBtn");
const cancelBtn = document.getElementById("cancelBtn");
const restockForm = document.getElementById("restockForm");
const restockMedicineSelect = document.getElementById("restockMedicineId");
const restockQuantity = document.getElementById("restockQuantity");
const restockExpiryDate = document.getElementById("restockExpiryDate");
const searchInput = document.getElementById("searchInput");
const inventorySortSelect = document.getElementById("inventorySortSelect");
const saleForm = document.getElementById("saleForm");
const saleMedicineSelect = document.getElementById("saleMedicineSelect");
const saleQuantity = document.getElementById("saleQuantity");
const salePaymentMethod = document.getElementById("salePaymentMethod");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const adminCartList = document.getElementById("adminCartList");
const saleCartTotal = document.getElementById("saleCartTotal");
const clearSaleCartBtn = document.getElementById("clearSaleCartBtn");
const customerSearch = document.getElementById("customerSearch");
const customerHeaderSearch = document.getElementById("customerHeaderSearch");
const customerProductList = document.getElementById("customerProductList");
const customerExpiringTableBody = document.getElementById("customerExpiringTableBody");
const customerCartToggleBtn = document.getElementById("customerCartToggleBtn");
const customerCartCount = document.getElementById("customerCartCount");
const customerCartPanel = document.getElementById("customerCartPanel");
const customerCartBackdrop = document.getElementById("customerCartBackdrop");
const customerCartCloseBtn = document.getElementById("customerCartCloseBtn");
const customerCartItems = document.getElementById("customerCartItems");
const customerTotal = document.getElementById("customerTotal");
const customerPortalName = document.getElementById("customerPortalName");
const customerPortalPhone = document.getElementById("customerPortalPhone");
const customerHistoryFilter = document.getElementById("customerHistoryFilter");
const customerPurchaseHistoryList = document.getElementById("customerPurchaseHistoryList");
const customerPaymentOrders = document.getElementById("customerPaymentOrders");
const customerPaymentsMessage = document.getElementById("customerPaymentsMessage");
const unpaidPaymentCount = document.getElementById("unpaidPaymentCount");
const adminPaymentOrdersList = document.getElementById("adminPaymentOrders");
const adminPaymentsMessage = document.getElementById("adminPaymentsMessage");
const adminShipmentsList = document.getElementById("adminShipmentsList");
const adminShipmentsMessage = document.getElementById("adminShipmentsMessage");
const refreshAdminShipmentsBtn = document.getElementById("refreshAdminShipmentsBtn");
const toggleDeliveredShipmentsBtn = document.getElementById("toggleDeliveredShipmentsBtn");
const checkoutMessage = document.getElementById("checkoutMessage");
const customerCheckoutBtn = document.getElementById("customerCheckoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutAddress = document.getElementById("checkoutAddress");
const checkoutAddressSuggestions = document.getElementById("checkoutAddressSuggestions");
const addressAutocompleteStatus = document.getElementById("addressAutocompleteStatus");
const checkoutOrderPreview = document.getElementById("checkoutOrderPreview");
const checkoutPaymentDetails = document.getElementById("checkoutPaymentDetails");
const checkoutItemCount = document.getElementById("checkoutItemCount");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutShippingCost = document.getElementById("checkoutShippingCost");
const checkoutTotalPayment = document.getElementById("checkoutTotalPayment");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const cancelCheckoutBtn = document.getElementById("cancelCheckoutBtn");
const confirmCheckoutBtn = document.getElementById("confirmCheckoutBtn");
let addressLookupTimer = null;
let addressLookupController = null;
let activeAddressSuggestionIndex = -1;
let selectedDemoBank = "BCA";
let selectedDemoWallet = "DANA";
const shipmentStatuses = [
  "Perlu Disiapkan",
  "Sedang Disiapkan",
  "Diserahkan ke Kurir",
  "Dalam Pengiriman",
  "Terkirim",
];
const navButtons = document.querySelectorAll(".nav-item");
const roleButtons = document.querySelectorAll(".role-btn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const registerFullName = document.getElementById("registerFullName");
const registerUsername = document.getElementById("registerUsername");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerPasswordConfirm = document.getElementById("registerPasswordConfirm");
const showRegisterBtn = document.getElementById("showRegisterBtn");
const showLoginBtn = document.getElementById("showLoginBtn");
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const authMessage = document.getElementById("authMessage");
const logoutBtn = document.getElementById("logoutBtn");
const settingsToggleBtn = document.getElementById("settingsToggleBtn");
const settingsMenu = document.getElementById("settingsMenu");
const sidebar = document.getElementById("appSidebar");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarWelcomeName = document.getElementById("sidebarWelcomeName");
const profileModal = document.getElementById("profileModal");
const profileForm = document.getElementById("profileForm");
const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileEmail = document.getElementById("profileEmail");
const profileMessage = document.getElementById("profileMessage");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const passwordChangeForm = document.getElementById("passwordChangeForm");
const currentPassword = document.getElementById("currentPassword");
const newPassword = document.getElementById("newPassword");
const confirmNewPassword = document.getElementById("confirmNewPassword");
const passwordChangeMessage = document.getElementById("passwordChangeMessage");
const changePasswordBtn = document.getElementById("changePasswordBtn");
const closeProfileBtn = document.getElementById("closeProfileBtn");
const cancelProfileBtn = document.getElementById("cancelProfileBtn");
const helpModal = document.getElementById("helpModal");
const closeHelpBtn = document.getElementById("closeHelpBtn");
const closeHelpActionBtn = document.getElementById("closeHelpActionBtn");
const notificationModal = document.getElementById("notificationModal");
const notificationTitle = document.getElementById("notificationTitle");
const notificationMessage = document.getElementById("notificationMessage");
const confirmNotificationBtn = document.getElementById("confirmNotificationBtn");
const cancelNotificationBtn = document.getElementById("cancelNotificationBtn");
const closeNotificationBtn = document.getElementById("closeNotificationBtn");
const receiptModal = document.getElementById("receiptModal");
const receiptModalContent = document.getElementById("receiptModalContent");
const closeReceiptBtn = document.getElementById("closeReceiptBtn");
const closeReceiptActionBtn = document.getElementById("closeReceiptActionBtn");
const printReceiptBtn = document.getElementById("printReceiptBtn");
const pageSections = document.querySelectorAll(".page-section");

const formFields = {
  id: document.getElementById("medicineId"),
  name: document.getElementById("medicineName"),
  category: document.getElementById("medicineCategory"),
  entryDate: document.getElementById("medicineEntryDate"),
  stock: document.getElementById("medicineStock"),
  costPrice: document.getElementById("medicineCostPrice"),
  price: document.getElementById("medicinePrice"),
  expiry: document.getElementById("medicineExpiry"),
  status: document.getElementById("medicineStatus"),
};
const expiryWarning = document.getElementById("medicineExpiryWarning");

function hasValidCost(value) {
  return value !== undefined && value !== null && value !== "" && Number.isFinite(Number(value));
}

const savedMedicines = loadState(STORAGE_KEYS.medicines, seedMedicines);
let medicines = savedMedicines.map((medicine) => {
  if (hasValidCost(medicine.costPrice)) {
    return { ...medicine, costPrice: Number(medicine.costPrice) };
  }

  const seededMedicine = seedMedicines.find((seed) => seed.id === medicine.id);
  return { ...medicine, costPrice: seededMedicine ? seededMedicine.costPrice : null };
});
if (medicines.some((medicine, index) => medicine.costPrice !== savedMedicines[index].costPrice)) {
  saveState(STORAGE_KEYS.medicines, medicines);
}
localStorage.removeItem("smart-medicine-suppliers");
const savedTransactions = loadState(STORAGE_KEYS.sales, seedTransactions);
let transactionsNeedMigration = false;
let transactions = savedTransactions.map((sale) => ({
  ...sale,
  items: (Array.isArray(sale.items) ? sale.items : []).map((item) => {
    const medicine = medicines.find((entry) => entry.name === item.name);
    const unitCost = hasValidCost(item.unitCost) ? Number(item.unitCost) : medicine?.costPrice ?? null;
    const category = item.category || medicine?.category || "";
    if (item.unitCost !== unitCost || item.category !== category) {
      transactionsNeedMigration = true;
    }
    return { ...item, unitCost, category };
  }),
}));
if (transactionsNeedMigration) {
  saveState(STORAGE_KEYS.sales, transactions);
}
let customerPurchaseHistory = loadState(STORAGE_KEYS.customerPurchases, []);
let paymentCredentials = loadPaymentCredentials();
let customerOrders = [];
let adminOrders = [];
let adminShipmentOrders = [];
let showDeliveredShipments = false;
let customerReportOrders = [];
let adminReportsError = "";
let adminReportsWarning = "";
let inventoryLogs = loadState(STORAGE_KEYS.logs, seedLogs);
let currentReceipt = transactions[0] || null;
let customerCart = [];
let adminCart = [];
const notificationQueue = [];
let activeNotificationResolve = null;
let notificationReturnFocus = null;
let currentAdminView = "dashboard";
let currentRole = "admin";
let selectedReportPeriod = "all";

function loadState(key, fallback) {
  const saved = localStorage.getItem(key);
  if (!saved) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return structuredClone(fallback);
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : structuredClone(fallback);
  } catch (error) {
    console.error("Gagal memuat data", error);
    return structuredClone(fallback);
  }
}

function saveState(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadPaymentCredentials() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.paymentCredentials) || "[]");
    return Array.isArray(saved)
      ? saved.filter((entry) => entry && typeof entry.orderId === "string" && typeof entry.token === "string")
      : [];
  } catch (error) {
    console.error("Gagal memuat kredensial pembayaran customer.", error);
    return [];
  }
}

async function apiRequest(path, options = {}) {
  const request = {
    method: options.method || "GET",
    credentials: "same-origin",
    headers: {},
  };
  if (options.body !== undefined) {
    request.headers["Content-Type"] = "application/json";
    request.body = JSON.stringify(options.body);
  }

  const response = await fetch(path, request);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("API backend tidak aktif. Jalankan `npm run dev` dari folder aplikasi, bukan `npm run dev:vite`.");
  }
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Respons server tidak valid.");
  }
  if (!response.ok) {
    const error = new Error(payload.error || `Permintaan gagal (${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return payload;
}

function mapMedicineFromApi(medicine) {
  return {
    id: Number(medicine.id),
    name: medicine.name,
    category: medicine.category,
    entryDate: medicine.entryDate || medicine.entry_date,
    stock: Number(medicine.stock),
    costPrice: Number(medicine.costPrice ?? medicine.cost_price),
    price: Number(medicine.price ?? medicine.sale_price),
    expiry: medicine.expiry || medicine.expiry_date,
    status: medicine.status,
  };
}

async function loadMedicinesFromApi() {
  const result = await apiRequest("/api/medicines");
  if (!Array.isArray(result.medicines)) throw new Error("Data inventory dari server tidak valid.");
  medicines = result.medicines.map(mapMedicineFromApi);
  saveState(STORAGE_KEYS.medicines, medicines);
  renderAll();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function formatDate(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getFilteredMedicines() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = query
    ? medicines.filter((item) => [item.name, item.category].some((value) => value.toLowerCase().includes(query)))
    : medicines;

  const sortBy = inventorySortSelect.value;
  const comparators = {
    "stock-asc": (a, b) => Number(a.stock) - Number(b.stock),
    "price-asc": (a, b) => Number(a.price) - Number(b.price),
    "expiry-asc": (a, b) => String(a.expiry || "").localeCompare(String(b.expiry || "")),
  };
  const compare = comparators[sortBy];
  return compare
    ? [...filtered].sort((a, b) => compare(a, b) || a.name.localeCompare(b.name))
    : filtered;
}

function recalcStatus(stock) {
  if (stock <= 0) return "Habis";
  if (stock <= 20) return "Stok Rendah";
  return "Tersedia";
}

function getStatusClass(status) {
  const normalized = status.toLowerCase();
  if (normalized.includes("habis")) return "status-empty";
  if (normalized.includes("rendah")) return "status-low";
  return "status-available";
}

function addInventoryLog(type, medicineName, qty, note = "") {
  inventoryLogs.unshift({
    id: Date.now() + Math.random(),
    type,
    medicineName,
    qty,
    date: new Date().toISOString().slice(0, 10),
    note,
  });
  saveState(STORAGE_KEYS.logs, inventoryLogs);
}

function renderSummary() {
  const totalMedicine = medicines.length;
  const totalStock = medicines.reduce((sum, item) => sum + Number(item.stock || 0), 0);
  const lowStock = medicines.filter((item) => Number(item.stock || 0) <= 20).length;
  const inventoryValue = medicines.reduce((sum, item) => sum + Number(item.stock || 0) * Number(item.price || 0), 0);
  const revenue = transactions.reduce((sum, item) => sum + Number(item.total || 0), 0);
  const todaySales = transactions.filter((item) => item.date === new Date().toISOString().slice(0, 10)).reduce((sum, item) => sum + Number(item.total || 0), 0);

  document.getElementById("totalMedicine").textContent = totalMedicine;
  document.getElementById("medicineValue").textContent = `Nilai stok: ${formatCurrency(inventoryValue)}`;
  document.getElementById("dailySales").textContent = formatCurrency(todaySales || totalStock * 1500);
  document.getElementById("lowStockCount").textContent = lowStock;
  document.getElementById("revenueValue").textContent = formatCurrency(revenue);
  document.getElementById("transactionCount").textContent = String(transactions.length);
}

function renderLowStock() {
  const lowStockItems = medicines.filter((item) => Number(item.stock || 0) <= 20);

  if (!lowStockItems.length) {
    lowStockList.innerHTML = '<div class="empty-state">Tidak ada stok yang perlu diingatkan.</div>';
    return;
  }

  lowStockList.innerHTML = lowStockItems
    .slice(0, 5)
    .map(
      (item) => `
        <div class="alert-item">
          <h4>${escapeHtml(item.name)}</h4>
          <p>Sisa stok: <strong>${Number(item.stock)}</strong> pcs • ${escapeHtml(item.category)}</p>
        </div>
      `
    )
    .join("");
}

function renderInventoryTable() {
  const rowsForMedicines = (items) => items
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.name)}</td>
          <td>${escapeHtml(item.category)}</td>
          <td>${escapeHtml(formatDate(item.entryDate))}</td>
          <td>${escapeHtml(formatDate(item.expiry))}</td>
          <td>${Number(item.stock)}</td>
          <td>${formatCurrency(item.price)}</td>
          <td><span class="status-pill ${getStatusClass(item.status)}">${escapeHtml(item.status)}</span></td>
          <td>
            <div class="row-actions">
              <button class="action-btn edit-btn" data-action="edit" data-id="${item.id}">Edit</button>
              <button class="action-btn delete-btn" data-action="delete" data-id="${item.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");

  const emptyRow = '<tr><td colspan="8" class="empty-state">Tidak ada obat yang cocok dengan pencarian.</td></tr>';
  medicineTableBody.innerHTML = rowsForMedicines(medicines) || emptyRow;
  inventoryTableBody.innerHTML = rowsForMedicines(getFilteredMedicines()) || emptyRow;
}

function renderInventoryLogs() {
  if (!inventoryLogTableBody) return;

  inventoryLogTableBody.innerHTML = inventoryLogs
    .slice(0, 8)
    .map(
      (log) => `
        <tr>
          <td>${escapeHtml(formatDate(log.date))}</td>
          <td>${log.type === "in" ? "Masuk" : "Keluar"}</td>
          <td>${escapeHtml(log.medicineName)}</td>
          <td>${Number(log.qty)}</td>
          <td>${escapeHtml(log.note || "-")}</td>
        </tr>
      `
    )
    .join("");
}

function getFilteredReportSales() {
  const startDate = reportStartDate.value;
  const endDate = reportEndDate.value;
  if (startDate && endDate && startDate > endDate) {
    return { rows: [], error: "Tanggal mulai tidak boleh melewati tanggal akhir." };
  }

  const category = reportCategoryFilter.value;
  const reportSales = [
    ...transactions.map((sale) => ({ ...sale, isPaid: true, paymentStatus: "Lunas" })),
    ...customerReportOrders,
  ];
  const rows = reportSales.flatMap((sale) => {
    const date = String(sale.date || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
    if (startDate && date < startDate) return [];
    if (endDate && date > endDate) return [];

    const items = (Array.isArray(sale.items) ? sale.items : [])
      .map((item) => {
        const medicine = medicines.find((entry) => entry.name === item.name);
        const unitCost = hasValidCost(item.unitCost)
          ? Number(item.unitCost)
          : hasValidCost(medicine?.costPrice)
            ? Number(medicine.costPrice)
            : null;
        const quantity = Number(item.qty) || 0;
        const unitPrice = Number(item.unitPrice) || 0;
        const itemRevenue = hasValidCost(item.subtotal) ? Number(item.subtotal) : quantity * unitPrice;

        return {
          ...item,
          category: item.category || medicine?.category || "",
          quantity,
          unitCost,
          revenue: itemRevenue,
          cost: unitCost === null ? null : unitCost * quantity,
        };
      })
      .filter((item) => category === "all" || item.category === category);

    if (!items.length) return [];

    const isPaid = sale.isPaid !== false;
    const hasMissingCost = isPaid && items.some((item) => item.cost === null);
    const orderRevenue = items.reduce((sum, item) => sum + item.revenue, 0);
    const orderCost = items.reduce((sum, item) => sum + item.cost, 0);
    const revenue = isPaid ? orderRevenue : 0;
    const cost = !isPaid ? 0 : hasMissingCost ? null : orderCost;

    return [{
      sale,
      date,
      items,
      isPaid,
      orderRevenue,
      revenue,
      cost,
      profit: cost === null ? null : revenue - cost,
      units: isPaid ? items.reduce((sum, item) => sum + item.quantity, 0) : 0,
      hasMissingCost,
    }];
  });

  return { rows, error: "" };
}

function renderSalesHistory(reportRows) {
  const rows = [...reportRows]
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 8)
    .map(
      ({ sale, date, orderRevenue }) => `
        <tr>
          <td>${formatDate(date)}</td>
          <td>${escapeHtml(sale.customer || "Umum")}</td>
          <td>${escapeHtml(sale.id || "-")}</td>
          <td>${escapeHtml(sale.paymentStatus || "Lunas")}</td>
          <td>${formatCurrency(orderRevenue)}</td>
        </tr>
      `
    )
    .join("");

  salesHistoryBody.innerHTML = rows || '<tr><td colspan="5" class="empty-state">Tidak ada transaksi untuk filter ini.</td></tr>';
}

function renderMonthlySales(reportRows) {
  const monthlySales = new Map();

  reportRows.forEach((row) => {
    if (!row.isPaid) return;
    const period = row.date.slice(0, 7);
    const summary = monthlySales.get(period) || {
      count: 0,
      revenue: 0,
      cost: 0,
      units: 0,
      hasMissingCost: false,
    };
    summary.count += 1;
    summary.revenue += row.revenue;
    summary.units += row.units;
    summary.hasMissingCost ||= row.hasMissingCost;
    if (!row.hasMissingCost) summary.cost += row.cost;
    monthlySales.set(period, summary);
  });

  monthlySalesBody.innerHTML =
    Array.from(monthlySales.entries())
      .sort(([firstPeriod], [secondPeriod]) => secondPeriod.localeCompare(firstPeriod))
      .map(([period, summary]) => {
        const [year, month] = period.split("-").map(Number);
        const monthLabel = new Intl.DateTimeFormat("id-ID", {
          month: "long",
          year: "numeric",
        }).format(new Date(year, month - 1, 1));
        const profit = summary.hasMissingCost ? null : summary.revenue - summary.cost;
        const margin = profit === null || summary.revenue === 0 ? null : (profit / summary.revenue) * 100;

        return `
          <tr>
            <td>${monthLabel}</td>
            <td>${summary.count}</td>
            <td>${formatCurrency(summary.revenue)}</td>
            <td>${summary.hasMissingCost ? "HPP belum lengkap" : formatCurrency(summary.cost)}</td>
            <td>${profit === null ? "HPP belum lengkap" : formatCurrency(profit)}</td>
            <td>${margin === null ? "-" : `${formatNumber(margin)}%`}</td>
            <td>${summary.units}</td>
          </tr>
        `;
      })
      .join("") || '<tr><td colspan="7" class="empty-state">Tidak ada data penjualan untuk filter ini.</td></tr>';
}

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(value);
}

function renderReportDashboard() {
  const { rows, error } = getFilteredReportSales();
  const paidRows = rows.filter((row) => row.isPaid);
  const pendingRows = rows.filter((row) => !row.isPaid);
  const revenue = paidRows.reduce((sum, row) => sum + row.revenue, 0);
  const hasMissingCost = paidRows.some((row) => row.hasMissingCost);
  const cost = hasMissingCost ? null : paidRows.reduce((sum, row) => sum + row.cost, 0);
  const profit = cost === null ? null : revenue - cost;
  const margin = profit === null || revenue === 0 ? null : (profit / revenue) * 100;
  const units = paidRows.reduce((sum, row) => sum + row.units, 0);

  reportRevenueValue.textContent = formatCurrency(revenue);
  reportCostValue.textContent = cost === null ? "HPP belum lengkap" : formatCurrency(cost);
  reportProfitValue.textContent = profit === null ? "HPP belum lengkap" : formatCurrency(profit);
  reportMarginValue.textContent = margin === null ? "-" : `${formatNumber(margin)}%`;
  reportUnitsValue.textContent = `${units} pcs`;
  reportTransactionsValue.textContent = String(paidRows.length);
  reportPendingOrdersValue.textContent = String(pendingRows.length);
  reportPendingOrdersAmount.textContent = formatCurrency(
    pendingRows.reduce((sum, row) => sum + row.orderRevenue, 0),
  );

  const messages = [
    error,
    adminReportsError,
    adminReportsWarning,
    pendingRows.length ? `${pendingRows.length} pesanan belum lunas; omzet hanya menghitung transaksi lunas.` : "",
    hasMissingCost ? "Lengkapi Harga Pokok (HPP) obat agar laba dan margin dapat dihitung." : "",
  ].filter(Boolean);
  reportFilterMessage.textContent = messages.join(" ");
  reportFilterMessage.classList.toggle("error", Boolean(error || adminReportsError));

  renderMonthlySales(rows);
  renderSalesHistory(rows);
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateReportPeriodButtons() {
  reportPeriodButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.reportPeriod === selectedReportPeriod);
  });
}

function applyReportPeriod(period) {
  selectedReportPeriod = period;
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const end = new Date(start);

  if (period === "daily") {
    reportStartDate.value = formatDateInput(start);
    reportEndDate.value = formatDateInput(end);
  } else if (period === "weekly") {
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    end.setTime(start.getTime());
    end.setDate(end.getDate() + 6);
    reportStartDate.value = formatDateInput(start);
    reportEndDate.value = formatDateInput(end);
  } else if (period === "monthly") {
    reportStartDate.value = formatDateInput(new Date(today.getFullYear(), today.getMonth(), 1));
    reportEndDate.value = formatDateInput(new Date(today.getFullYear(), today.getMonth() + 1, 0));
  } else if (period === "yearly") {
    reportStartDate.value = formatDateInput(new Date(today.getFullYear(), 0, 1));
    reportEndDate.value = formatDateInput(new Date(today.getFullYear(), 11, 31));
  } else {
    reportStartDate.value = "";
    reportEndDate.value = "";
  }

  updateReportPeriodButtons();
  renderReportDashboard();
}

function exportReportToExcel() {
  const { rows, error } = getFilteredReportSales();
  if (error) {
    renderReportDashboard();
    return;
  }

  const csvRows = [[
    "Tanggal",
    "ID Transaksi",
    "Pelanggan",
    "Status Pembayaran",
    "Kategori",
    "Nama Obat",
    "Jumlah",
    "Pendapatan",
    "HPP",
    "Laba Kotor",
  ]];

  rows.forEach(({ sale, date, items, isPaid }) => {
    items.forEach((item) => {
      csvRows.push([
        date,
        sale.id || "",
        sale.customer || "Umum",
        sale.paymentStatus || "Lunas",
        item.category,
        item.name,
        item.quantity,
        isPaid ? item.revenue : "",
        isPaid ? item.cost ?? "" : "",
        !isPaid || item.cost === null ? "" : item.revenue - item.cost,
      ]);
    });
  });

  const escapeCsvValue = (value) => {
    const text = String(value ?? "");
    const safeText = typeof value === "string" && /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  };
  const csv = `\uFEFF${csvRows.map((row) => row.map(escapeCsvValue).join(",")).join("\r\n")}`;
  const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `laporan-apotek-${formatDateInput(new Date())}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getCustomerFilteredProducts() {
  const query = (customerSearch ? customerSearch.value : "").trim().toLowerCase();
  const availableMedicines = medicines.filter((item) => Number(item.stock || 0) > 0);
  if (!query) return availableMedicines;
  return availableMedicines.filter((item) => [item.name, item.category].some((value) => String(value).toLowerCase().includes(query)));
}

function getExpiryStatus(dateString) {
  if (!dateString) {
    return { level: "normal", label: "Expired: -", daysLeft: null };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiryDate = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(expiryDate.getTime())) {
    return { level: "normal", label: "Expired: -", daysLeft: null };
  }

  const daysLeft = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
  if (daysLeft < 0) {
    return { level: "expired", label: `Expired: ${formatDate(dateString)}`, daysLeft };
  }
  if (daysLeft <= 30) {
    return { level: "warning", label: `Expired: ${formatDate(dateString)}`, daysLeft };
  }

  return { level: "normal", label: `Expired: ${formatDate(dateString)}`, daysLeft };
}

function getExpiringCustomerMedicines() {
  return medicines
    .map((medicine) => ({ medicine, expiryStatus: getExpiryStatus(medicine.expiry) }))
    .filter(({ medicine, expiryStatus }) =>
      Number(medicine.stock || 0) > 0 && expiryStatus.level === "warning",
    )
    .sort((first, second) =>
      first.expiryStatus.daysLeft - second.expiryStatus.daysLeft
      || first.medicine.name.localeCompare(second.medicine.name),
    );
}

function renderCustomerProducts() {
  if (!customerProductList) return;

  const items = getCustomerFilteredProducts();

  if (!items.length) {
    const hasAvailableMedicines = medicines.some((item) => Number(item.stock || 0) > 0);
    customerProductList.innerHTML = `<div class="empty-state">${hasAvailableMedicines ? "Tidak ada obat yang cocok dengan pencarian." : "Belum ada obat dengan stok tersedia."}</div>`;
    return;
  }

  customerProductList.innerHTML = items
    .map((item) => {
      const inCartQty = customerCart.find((entry) => entry.id === item.id)?.qty || 0;
      const disabled = Number(item.stock || 0) <= 0 ? "disabled" : "";
      return `
        <article class="customer-product-card ${disabled ? "sold-out" : ""}">
          <div class="product-info">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(item.category)}</span>
            <small>Expired: ${escapeHtml(formatDate(item.expiry))}</small>
            <small>Stok: ${Number(item.stock)}</small>
          </div>
          <div class="product-meta">
            <span>${formatCurrency(item.price)}</span>
            <button class="primary-btn product-btn" data-customer-product="${item.id}" ${disabled} type="button">${inCartQty ? `Tambah (${inCartQty})` : "Tambah"}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderExpiringCustomerProducts() {
  if (!customerExpiringTableBody) return;

  const items = getExpiringCustomerMedicines();
  if (!items.length) {
    customerExpiringTableBody.innerHTML = '<tr><td colspan="7" class="empty-state">Tidak ada obat yang akan kedaluwarsa dalam 30 hari ke depan.</td></tr>';
    return;
  }

  customerExpiringTableBody.innerHTML = items
    .map(({ medicine, expiryStatus }) => {
      const inCartQty = customerCart.find((entry) => entry.id === medicine.id)?.qty || 0;
      const expiryLabel = expiryStatus.daysLeft === 0
        ? "Kedaluwarsa hari ini"
        : `${expiryStatus.daysLeft} hari lagi`;
      return `
        <tr class="customer-expiring-row">
          <td><strong>${escapeHtml(medicine.name)}</strong></td>
          <td>${escapeHtml(medicine.category)}</td>
          <td>${escapeHtml(formatDate(medicine.expiry))}</td>
          <td><span class="customer-expiry-soon">${escapeHtml(expiryLabel)}</span></td>
          <td>${Number(medicine.stock)} pcs</td>
          <td>${formatCurrency(medicine.price)}</td>
          <td><button class="primary-btn product-btn" data-customer-product="${medicine.id}" type="button">${inCartQty ? `Tambah (${inCartQty})` : "Tambah"}</button></td>
        </tr>
      `;
    })
    .join("");
}

function renderCustomerCart() {
  if (!customerCartItems) return;
  const itemCount = customerCart.reduce((sum, item) => sum + item.qty, 0);
  if (customerCartCount) {
    customerCartCount.textContent = itemCount > 99 ? "99+" : String(itemCount);
    customerCartCount.hidden = itemCount === 0;
  }
  if (customerCartToggleBtn) {
    customerCartToggleBtn.setAttribute("aria-label", `Buka keranjang, ${itemCount} barang`);
  }

  if (!customerCart.length) {
    customerCartItems.innerHTML = '<div class="empty-state">Keranjang masih kosong.</div>';
    customerTotal.textContent = formatCurrency(0);
    return;
  }

  customerCartItems.innerHTML = customerCart
    .map(
      (item) => `
        <div class="cart-item">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <small>${formatCurrency(item.price)} / pcs</small>
          </div>
          <div class="cart-item-actions">
            <button class="icon-btn minus-btn" data-cart-action="decrease" data-id="${item.id}" type="button">-</button>
            <span>${item.qty}</span>
            <button class="icon-btn plus-btn" data-cart-action="increase" data-id="${item.id}" type="button">+</button>
          </div>
        </div>
      `
    )
    .join("");

  const total = customerCart.reduce((sum, item) => sum + item.price * item.qty, 0);
  customerTotal.textContent = formatCurrency(total);
}

function getPurchaseStatusLabel(purchase) {
  return purchase.status || purchase.paymentStatus || "Sudah Dibayar";
}

function getPurchaseStatusClass(status) {
  const normalized = (status || "Sudah Dibayar").toLowerCase();
  if (normalized.includes("ditolak")) return "status-rejected";
  if (normalized.includes("dibayar") || normalized.includes("lunas")) return "status-paid";
  if (normalized.includes("menunggu")) return "status-processing";
  if (normalized.includes("dibatalkan")) return "status-processing";
  if (normalized.includes("disiapkan")) return "status-processing";
  if (normalized.includes("kurir") || normalized.includes("pengiriman")) return "status-shipping";
  if (normalized.includes("terkirim")) return "status-complete";
  if (normalized.includes("diproses") || normalized.includes("proses")) return "status-processing";
  if (normalized.includes("dikirim")) return "status-shipping";
  if (normalized.includes("selesai")) return "status-complete";
  return "status-paid";
}

function mapOrderToReceipt(order) {
  const paymentStatus = order.payment_status === "paid"
    ? "Sudah Dibayar"
    : order.payment_status === "reported_paid"
      ? "Menunggu Konfirmasi"
      : order.payment_status === "rejected"
        ? "Pembayaran Ditolak"
        : order.payment_status === "cancelled"
          ? "Dibatalkan"
          : "Menunggu Pembayaran";
  const deliveryStatus = order.delivery_status || "Menunggu Pembayaran";

  return {
    id: order.order_code,
    date: String(order.created_at || "").slice(0, 10),
    createdAt: order.created_at,
    customer: order.customer_name + (order.customer_phone ? ` (${order.customer_phone})` : ""),
    total: Number(order.total_amount),
    shippingMethod: order.shipping_method,
    paymentMethod: order.payment_method,
    deliveryAddress: order.delivery_address,
    items: (order.items || []).map((item) => ({
      name: item.medicine_name,
      category: "",
      qty: Number(item.quantity),
      unitPrice: Number(item.unit_price),
      unitCost: Number(item.unit_cost),
      expiry: item.expiry_date,
      subtotal: Number(item.line_total),
    })),
    status: paymentStatus,
    paymentStatus,
    deliveryStatus,
    trackingNumber: order.tracking_number || "",
  };
}

function mapOrderToReportSale(order) {
  const paymentStatus = order.payment_status === "paid"
    ? "Lunas"
    : order.payment_status === "reported_paid"
      ? "Menunggu Konfirmasi"
      : order.payment_status === "rejected"
        ? "Pembayaran Ditolak"
        : "Menunggu Pembayaran";

  return {
    id: order.order_code,
    date: String(order.created_at || "").slice(0, 10),
    customer: order.customer_name + (order.customer_phone ? ` (${order.customer_phone})` : ""),
    isPaid: order.payment_status === "paid",
    paymentStatus,
    items: (Array.isArray(order.items) ? order.items : []).map((item) => ({
      name: item.medicine_name,
      category: item.medicine_category || "",
      qty: Number(item.quantity),
      unitPrice: Number(item.unit_price),
      unitCost: Number(item.unit_cost),
      subtotal: Number(item.line_total),
    })),
  };
}

function renderCustomerPurchaseHistory() {
  if (!customerPurchaseHistoryList) return;

  const selectedStatus = customerHistoryFilter ? customerHistoryFilter.value : "all";
  const customerNameFilter = (customerPortalName && customerPortalName.value.trim().toLowerCase()) || "";

  const localPurchases = customerPurchaseHistory.filter((purchase) => {
    const customerText = (purchase.customer || "").toLowerCase();
    if (customerNameFilter && customerNameFilter !== "customer" && !customerText.includes(customerNameFilter)) {
      return false;
    }
    return true;
  });
  let purchases = [...customerOrders.map(mapOrderToReceipt), ...localPurchases];

  if (selectedStatus !== "all") {
    purchases = purchases.filter((purchase) => {
      const status = getPurchaseStatusLabel(purchase);
      const paymentStatus = purchase.paymentStatus || "";
      const deliveryStatus = purchase.deliveryStatus || "";
      return status === selectedStatus || paymentStatus === selectedStatus || deliveryStatus === selectedStatus;
    });
  }

  if (!purchases.length) {
    customerPurchaseHistoryList.innerHTML = '<div class="empty-state">Belum ada riwayat pembelian.</div>';
    return;
  }

  customerPurchaseHistoryList.innerHTML = purchases
    .slice(0, 6)
    .map((purchase) => {
      const status = getPurchaseStatusLabel(purchase);
      const deliveryStatus = purchase.deliveryStatus || "Menunggu Pembayaran";
      return `
        <div class="purchase-history-item">
          <div class="purchase-history-main">
            <div>
              <strong>${escapeHtml(purchase.id)}</strong>
              <span>${formatDate(purchase.date)} • ${escapeHtml(purchase.paymentMethod)}</span>
            </div>
            <span class="purchase-status ${getPurchaseStatusClass(status)}">${escapeHtml(status)}</span>
          </div>
          <div class="purchase-history-meta">
            <small>${purchase.items.length} item • ${escapeHtml(purchase.shippingMethod)}</small>
            <div class="purchase-shipment-meta">
              <span class="purchase-status ${getPurchaseStatusClass(deliveryStatus)}">Pengiriman: ${escapeHtml(deliveryStatus)}</span>
              ${purchase.trackingNumber ? `<small>No. resi: ${escapeHtml(purchase.trackingNumber)}</small>` : ""}
            </div>
            <button class="secondary-btn history-btn" data-history-id="${escapeHtml(purchase.id)}" type="button">Lihat struk</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function formatTimestamp(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function renderCustomerPayments() {
  if (!customerPaymentOrders) return;
  const pendingOrders = customerOrders.filter((order) => !["paid", "cancelled"].includes(order.payment_status));
  if (unpaidPaymentCount) unpaidPaymentCount.textContent = String(pendingOrders.length);

  if (!pendingOrders.length) {
    customerPaymentOrders.innerHTML = '<div class="empty-state">Tidak ada pembayaran yang belum lunas.</div>';
    return;
  }

  customerPaymentOrders.innerHTML = pendingOrders.map((order) => {
    const isReported = order.payment_status === "reported_paid";
    const isRejected = order.payment_status === "rejected";
    const status = isReported
      ? "Menunggu konfirmasi admin"
      : isRejected
        ? "Pembayaran ditolak"
        : "Belum lunas";
    const paymentInstructions = order.payment_method === "Cash"
      ? "Bayar tunai kepada kurir saat pesanan diterima."
      : "";
    const items = (order.items || []).map((item) => `
      <li>${escapeHtml(item.medicine_name)} × ${Number(item.quantity)} — ${formatCurrency(Number(item.line_total))}</li>
    `).join("");
    const credential = paymentCredentials.find((entry) => entry.orderId === order.id);

    return `
      <article class="payment-order-card">
        <div class="payment-order-heading">
          <div>
            <strong>${escapeHtml(order.order_code)}</strong>
            <small>${formatTimestamp(order.created_at)}</small>
          </div>
          <span class="payment-status ${isReported ? "reported" : isRejected ? "rejected" : ""}">${status}</span>
        </div>
        <ul class="payment-order-items">${items}</ul>
        <div class="payment-order-meta">
          <span>Pengiriman: ${escapeHtml(order.shipping_method)}</span>
          <span>Metode: ${escapeHtml(order.payment_method)}</span>
        </div>
        ${paymentInstructions ? `<p class="payment-instructions">${paymentInstructions}</p>` : ""}
        ${getDemoPaymentDetailsMarkup(order.payment_method, credential, order.order_code)}
        <p class="payment-address">${escapeHtml(order.delivery_address)}</p>
        <div class="payment-order-total">
          <span>Total termasuk ongkir</span>
          <strong>${formatCurrency(Number(order.total_amount))}</strong>
        </div>
        ${!isReported && credential ? `<button class="primary-btn" data-report-payment="${escapeHtml(order.id)}" type="button">${isRejected ? "Kirim ulang konfirmasi" : ["Cash", "QRIS"].includes(order.payment_method) ? "Saya sudah membayar" : "Simulasikan pembayaran demo"}</button>` : ""}
      </article>
    `;
  }).join("");
}

async function loadCustomerPayments() {
  if (!customerPaymentOrders) return;
  if (customerPaymentsMessage) customerPaymentsMessage.textContent = "";
  try {
    const orders = [];
    const tokens = paymentCredentials.map((entry) => entry.token);
    for (let index = 0; index < tokens.length; index += 50) {
      const result = await apiRequest("/api/customer/payments", {
        method: "POST",
        body: { action: "list", tokens: tokens.slice(index, index + 50) },
      });
      if (Array.isArray(result.orders)) orders.push(...result.orders);
    }
    customerOrders = orders;
    renderCustomerPayments();
    renderCustomerPurchaseHistory();
  } catch (error) {
    console.error("Could not load customer payments:", error);
    if (customerPaymentsMessage) customerPaymentsMessage.textContent = error.message || "Pembayaran tidak dapat dimuat.";
  }
}

async function reportCustomerPayment(orderId) {
  const credential = paymentCredentials.find((entry) => entry.orderId === orderId);
  if (!credential) return;

  try {
    await apiRequest("/api/customer/payments", {
      method: "POST",
      body: { action: "reportPaid", orderId, paymentToken: credential.token },
    });
    await loadCustomerPayments();
  } catch (error) {
    console.error("Could not report customer payment:", error);
    if (customerPaymentsMessage) customerPaymentsMessage.textContent = error.message || "Status pembayaran tidak dapat diperbarui.";
  }
}

function renderAdminPayments() {
  if (!adminPaymentOrdersList) return;
  if (!adminOrders.length) {
    adminPaymentOrdersList.innerHTML = '<div class="empty-state">Tidak ada pembayaran yang menunggu konfirmasi.</div>';
    return;
  }

  adminPaymentOrdersList.innerHTML = adminOrders.map((order) => {
    const isReported = order.payment_status === "reported_paid";
    const isRejected = order.payment_status === "rejected";
    return `
      <article class="admin-payment-order">
        <div>
          <strong>${escapeHtml(order.order_code)}</strong>
          <small>${escapeHtml(order.customer_name)} • ${escapeHtml(order.customer_phone)}</small>
          <small>Pesanan masuk: ${formatTimestamp(order.created_at)}</small>
        </div>
        <span>${isReported ? "Dilaporkan sudah dibayar" : isRejected ? "Pembayaran ditolak" : "Belum lunas"}</span>
        <strong>${formatCurrency(Number(order.total_amount))}</strong>
        ${isReported ? `
          <div class="admin-payment-actions">
            <button class="primary-btn" data-confirm-payment="${escapeHtml(order.id)}" type="button">Konfirmasi lunas</button>
            <button class="secondary-btn reject-payment-btn" data-reject-payment="${escapeHtml(order.id)}" type="button">Tolak konfirmasi</button>
          </div>
        ` : ""}
      </article>
    `;
  }).join("");
}

async function loadAdminPayments() {
  if (!adminPaymentOrdersList) return;
  if (adminPaymentsMessage) adminPaymentsMessage.textContent = "";
  try {
    const result = await apiRequest("/api/admin/payments");
    adminOrders = Array.isArray(result.orders) ? result.orders : [];
    renderAdminPayments();
  } catch (error) {
    console.error("Could not load admin payments:", error);
    if (adminPaymentsMessage) adminPaymentsMessage.textContent = error.message || "Pembayaran tidak dapat dimuat.";
  }
}

function renderAdminShipments() {
  if (!adminShipmentsList) return;
  const visibleOrders = adminShipmentOrders.filter((order) => (order.delivery_status === "Terkirim") === showDeliveredShipments);
  if (toggleDeliveredShipmentsBtn) {
    toggleDeliveredShipmentsBtn.textContent = showDeliveredShipments
      ? "Kembali ke Pengiriman Aktif"
      : "Pesanan Terkirim";
    toggleDeliveredShipmentsBtn.setAttribute("aria-pressed", String(showDeliveredShipments));
  }
  if (!visibleOrders.length) {
    adminShipmentsList.innerHTML = showDeliveredShipments
      ? '<div class="empty-state">Belum ada pesanan yang terkirim.</div>'
      : '<div class="empty-state">Tidak ada pesanan yang siap diproses.</div>';
    return;
  }

  adminShipmentsList.innerHTML = visibleOrders.map((order) => {
    const deliveryStatus = order.delivery_status === "Menunggu Pembayaran"
      ? "Perlu Disiapkan"
      : order.delivery_status;
    const selectedStatus = shipmentStatuses.includes(deliveryStatus) ? deliveryStatus : shipmentStatuses[0];
    const items = (order.items || []).map((item) => `
      <li>${escapeHtml(item.medicine_name)} × ${Number(item.quantity)}</li>
    `).join("");
    const options = shipmentStatuses.map((status) => `
      <option value="${status}" ${status === selectedStatus ? "selected" : ""}>${status}</option>
    `).join("");

    return `
      <article class="admin-shipment-order">
        <div class="shipment-order-heading">
          <div>
            <strong>${escapeHtml(order.order_code)}</strong>
            <small>Pesanan masuk: ${formatTimestamp(order.created_at)}</small>
          </div>
          <span class="purchase-status ${getPurchaseStatusClass(deliveryStatus)}">${escapeHtml(deliveryStatus)}</span>
        </div>
        <div class="shipment-customer">
          <strong>${escapeHtml(order.customer_name)} • ${escapeHtml(order.customer_phone)}</strong>
          <span>Kurir: ${escapeHtml(order.shipping_method)} • Pembayaran: ${order.payment_method === "Cash" ? "Cash/COD" : "Lunas"}</span>
          <span>Alamat: ${escapeHtml(order.delivery_address)}</span>
        </div>
        <div class="shipment-items">
          <strong>Barang yang perlu disiapkan</strong>
          <ul>${items || "<li>Detail barang tidak tersedia.</li>"}</ul>
        </div>
        <form class="shipment-update-form" data-shipment-form data-order-id="${escapeHtml(order.id)}">
          <label>
            <span>Status pengiriman</span>
            <select name="deliveryStatus">${options}</select>
          </label>
          <label>
            <span>Nomor resi (opsional)</span>
            <input name="trackingNumber" type="text" maxlength="100" value="${escapeHtml(order.tracking_number || "")}" />
          </label>
          <button class="primary-btn" type="submit">Simpan update</button>
        </form>
      </article>
    `;
  }).join("");
}

async function loadAdminShipments() {
  if (!adminShipmentsList) return false;
  if (adminShipmentsMessage) adminShipmentsMessage.textContent = "";
  try {
    const result = await apiRequest(`/api/admin/shipments${showDeliveredShipments ? "?delivered=true" : ""}`);
    if (!Array.isArray(result.orders)) throw new Error("Data pengiriman dari server tidak valid.");
    adminShipmentOrders = result.orders;
    renderAdminShipments();
    return true;
  } catch (error) {
    console.error("Could not load admin shipments:", error);
    if (adminShipmentsMessage) adminShipmentsMessage.textContent = error.message || "Data pengiriman tidak dapat dimuat.";
    return false;
  }
}

async function updateAdminShipment(orderId, deliveryStatus, trackingNumber) {
  try {
    await apiRequest("/api/admin/shipments", {
      method: "PATCH",
      body: { orderId, deliveryStatus, trackingNumber },
    });
    const updated = await loadAdminShipments();
    if (updated && adminShipmentsMessage) adminShipmentsMessage.textContent = "Status pengiriman berhasil disimpan.";
  } catch (error) {
    console.error("Could not update shipment:", error);
    if (adminShipmentsMessage) adminShipmentsMessage.textContent = error.message || "Status pengiriman tidak dapat disimpan.";
  }
}

async function loadAdminReports() {
  if (currentRole !== "admin") return;
  if (refreshReportBtn) refreshReportBtn.disabled = true;
  adminReportsError = "";
  adminReportsWarning = "";
  reportFilterMessage.textContent = "Memuat laporan pembelian customer...";
  reportFilterMessage.classList.remove("error");

  try {
    const result = await apiRequest("/api/admin/reports");
    if (!Array.isArray(result.orders)) throw new Error("Data laporan dari server tidak valid.");
    customerReportOrders = result.orders.map(mapOrderToReportSale);
    if (result.categorySnapshot === false) {
      adminReportsWarning = "Skema Supabase belum diperbarui; kategori memakai data obat saat ini. Jalankan ulang schema.sql agar kategori historis akurat.";
    }
  } catch (error) {
    console.error("Could not load admin reports:", error);
    adminReportsError = error.message || "Laporan pembelian customer tidak dapat dimuat.";
  } finally {
    if (refreshReportBtn) refreshReportBtn.disabled = false;
    renderReportDashboard();
  }
}

async function updateAdminPayment(orderId, action) {
  try {
    await apiRequest("/api/admin/payments", {
      method: "PATCH",
      body: { orderId, action },
    });
    await loadAdminPayments();
    await loadAdminReports();
  } catch (error) {
    console.error(`Could not ${action} payment:`, error);
    if (adminPaymentsMessage) {
      adminPaymentsMessage.textContent = error.message || (action === "reject"
        ? "Pembayaran tidak dapat ditolak."
        : "Pembayaran tidak dapat dikonfirmasi.");
    }
  }
}

function addCustomerCartItem(medicineId) {
  const medicine = medicines.find((item) => item.id === Number(medicineId));
  if (!medicine) return;
  if (Number(medicine.stock || 0) <= 0) {
    showAppNotification("Stok obat sudah habis.");
    return;
  }

  const existing = customerCart.find((item) => item.id === medicine.id);
  if (existing) {
    if (existing.qty >= Number(medicine.stock || 0)) {
      showAppNotification(`Stok untuk ${medicine.name} hanya tersisa ${medicine.stock}.`);
      return;
    }
    existing.qty += 1;
  } else {
    customerCart.push({ id: medicine.id, name: medicine.name, price: medicine.price, expiry: medicine.expiry, qty: 1 });
  }

  renderCustomerProducts();
  renderExpiringCustomerProducts();
  renderCustomerCart();
}

function updateCustomerCartItem(medicineId, delta) {
  const itemIndex = customerCart.findIndex((entry) => entry.id === Number(medicineId));
  if (itemIndex === -1) return;

  const item = customerCart[itemIndex];
  item.qty += delta;

  if (item.qty <= 0) {
    customerCart.splice(itemIndex, 1);
  }

  renderCustomerProducts();
  renderExpiringCustomerProducts();
  renderCustomerCart();
}

function getCheckoutShippingCost(method) {
  const fees = {
    GoSend: 15000,
    GrabExpress: 18000,
    JNE: 12000,
  };

  return fees[method] || 15000;
}

function renderCheckoutOrderPreview() {
  if (!checkoutOrderPreview) return;

  if (!customerCart.length) {
    checkoutOrderPreview.innerHTML = `
      <div class="checkout-empty-state">
        <div class="checkout-mini-badge">+</div>
        <div>
          <strong>Keranjang masih kosong</strong>
          <small>Pilih obat terlebih dahulu untuk checkout.</small>
        </div>
      </div>
    `;
    return;
  }

  const previewItems = customerCart.slice(0, 2);
  const totalQty = customerCart.reduce((sum, item) => sum + item.qty, 0);

  checkoutOrderPreview.innerHTML = previewItems
    .map(
      (item) => `
        <div class="checkout-order-item">
          <div class="checkout-mini-badge">+</div>
          <div class="checkout-order-copy">
            <strong>${escapeHtml(item.name)}</strong>
            <small>${item.qty} item • ${formatCurrency(item.price * item.qty)}</small>
          </div>
          <span class="checkout-order-qty">x${item.qty}</span>
        </div>
      `
    )
    .join("") + `
      <div class="checkout-order-footer">
        <span>${totalQty} item dibeli</span>
        <strong>${formatCurrency(customerCart.reduce((sum, item) => sum + item.price * item.qty, 0))}</strong>
      </div>
    `;
}

function updateCheckoutSummary() {
  const subtotal = customerCart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingMethod = document.querySelector('input[name="shippingMethod"]:checked')?.value || "GoSend";
  const shipping = getCheckoutShippingCost(shippingMethod);
  const total = subtotal + shipping;

  checkoutItemCount.textContent = String(customerCart.reduce((sum, item) => sum + item.qty, 0));
  checkoutSubtotal.textContent = formatCurrency(subtotal);
  checkoutShippingCost.textContent = formatCurrency(shipping);
  checkoutTotalPayment.textContent = formatCurrency(total);
  renderCheckoutOrderPreview();
}

function getDemoPaymentDetailsMarkup(paymentMethod, credential = {}, orderCode = "PREVIEW") {
  const orderSuffix = String(orderCode).replace(/[^a-z0-9]/gi, "").slice(-6).toUpperCase() || "PREVIEW";
  if (paymentMethod === "Cash") return "";

  if (paymentMethod === "QRIS") {
    return `
      <div class="demo-payment-details-card">
        <div class="demo-payment-brand"><img src="/brand-logos/qris.svg" alt="QRIS" /><span>QRIS aktif</span></div>
        <img class="qris-payment-image" src="/brand-logos/qris-payment-toko-kado-babyku.jpeg" alt="QRIS pembayaran untuk merchant TOKO KADO BABYKU" />
        <p class="qris-merchant-notice"><strong>Nama merchant: TOKO KADO BABYKU.</strong> Pastikan nama ini sesuai sebelum menyelesaikan pembayaran.</p>
        <p>Setelah membayar, pilih “Saya sudah membayar”. Admin akan memverifikasi pembayaran secara manual.</p>
      </div>
    `;
  }

  if (paymentMethod === "Bank Transfer") {
    const bank = credential.bank === "Mandiri" ? "Mandiri" : "BCA";
    const logo = bank === "Mandiri" ? "mandiri.svg" : "bca.svg";
    return `
      <div class="demo-payment-details-card">
        <div class="demo-payment-brand"><img src="/brand-logos/${logo}" alt="${bank}" /><span>Rekening demo ${bank}</span></div>
        <strong class="demo-payment-reference">DEMO-NOT-A-REAL-ACCOUNT</strong>
        <p>Bukan nomor rekening. Transfer sungguhan tidak tersedia dalam mode demo.</p>
      </div>
    `;
  }

  if (paymentMethod === "E-Wallet") {
    const wallet = credential.wallet === "OVO" ? "OVO" : "DANA";
    const walletLogo = wallet === "OVO" ? "ovo.svg" : "dana.png";
    return `
      <div class="demo-payment-details-card">
        <div class="demo-payment-brand"><img src="/brand-logos/${walletLogo}" alt="${wallet}" /><span>Virtual Account demo</span></div>
        <strong class="demo-payment-reference">DEMO-VA-${wallet}-${orderSuffix}</strong>
        <p>VA ini hanya identitas demo, bukan nomor pembayaran aktif.</p>
      </div>
    `;
  }

  return "";
}

function renderCheckoutPaymentDetails() {
  if (!checkoutPaymentDetails) return;
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash";
  if (paymentMethod === "Cash") {
    checkoutPaymentDetails.innerHTML = "";
    return;
  }

  const choices = paymentMethod === "Bank Transfer"
    ? `
      <div class="demo-payment-choices" role="group" aria-label="Pilih bank demo">
        <button type="button" class="${selectedDemoBank === "BCA" ? "selected" : ""}" data-demo-bank-choice="BCA" aria-pressed="${selectedDemoBank === "BCA"}"><img src="/brand-logos/bca.svg" alt="" /> BCA</button>
        <button type="button" class="${selectedDemoBank === "Mandiri" ? "selected" : ""}" data-demo-bank-choice="Mandiri" aria-pressed="${selectedDemoBank === "Mandiri"}"><img src="/brand-logos/mandiri.svg" alt="" /> Mandiri</button>
      </div>
    `
    : paymentMethod === "E-Wallet"
      ? `
        <div class="demo-payment-choices" role="group" aria-label="Pilih e-wallet demo">
        <button type="button" class="${selectedDemoWallet === "DANA" ? "selected" : ""}" data-demo-wallet-choice="DANA" aria-pressed="${selectedDemoWallet === "DANA"}"><img src="/brand-logos/dana.png" alt="" /> DANA</button>
        <button type="button" class="${selectedDemoWallet === "OVO" ? "selected" : ""}" data-demo-wallet-choice="OVO" aria-pressed="${selectedDemoWallet === "OVO"}"><img src="/brand-logos/ovo.svg" alt="" /> OVO</button>
        </div>
      `
      : "";

  checkoutPaymentDetails.innerHTML = `
    ${paymentMethod === "QRIS"
    ? '<div class="demo-payment-warning qris-active-notice">QRIS aktif. Pembayaran akan dikirim ke merchant yang tertera pada QR.</div>'
    : '<div class="demo-payment-warning">MODE DEMO — detail ini tidak dapat digunakan untuk melakukan pembayaran.</div>'}
    ${choices}
    ${getDemoPaymentDetailsMarkup(paymentMethod, { bank: selectedDemoBank, wallet: selectedDemoWallet })}
  `;
}

function hideAddressSuggestions() {
  if (addressLookupTimer !== null) {
    clearTimeout(addressLookupTimer);
    addressLookupTimer = null;
  }
  if (addressLookupController) {
    addressLookupController.abort();
    addressLookupController = null;
  }
  checkoutAddressSuggestions.replaceChildren();
  checkoutAddressSuggestions.hidden = true;
  checkoutAddress.setAttribute("aria-expanded", "false");
  checkoutAddress.removeAttribute("aria-activedescendant");
  activeAddressSuggestionIndex = -1;
}

function formatPhotonAddress(properties) {
  const streetName = properties.street || properties.name;
  const street = [properties.housenumber, streetName].filter(Boolean).join(" ");
  const parts = [
    properties.name && properties.name !== streetName ? properties.name : "",
    street,
    properties.district || properties.suburb,
    properties.city || properties.town || properties.village || properties.locality,
    properties.state,
    properties.postcode,
    properties.country,
  ].filter((part) => typeof part === "string" && part.trim());
  const seen = new Set();
  return parts
    .map((part) => part.trim())
    .filter((part) => {
      const normalized = part.toLowerCase();
      if (!part || seen.has(normalized)) return false;
      seen.add(normalized);
      return true;
    })
    .join(", ");
}

function selectAddressSuggestion(address) {
  checkoutAddress.value = address;
  hideAddressSuggestions();
  addressAutocompleteStatus.textContent = "Saran dipilih. Periksa kembali alamat sebelum melanjutkan.";
  checkoutAddress.focus();
}

function setActiveAddressSuggestion(index) {
  const options = Array.from(checkoutAddressSuggestions.querySelectorAll("[data-address-suggestion]"));
  if (!options.length) return;

  activeAddressSuggestionIndex = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => {
    const active = optionIndex === activeAddressSuggestionIndex;
    option.setAttribute("aria-selected", String(active));
    if (active) {
      checkoutAddress.setAttribute("aria-activedescendant", option.id);
      option.scrollIntoView({ block: "nearest" });
    }
  });
}

function renderAddressSuggestions(addresses) {
  checkoutAddressSuggestions.replaceChildren();
  addresses.forEach((address, index) => {
    const option = document.createElement("li");
    option.role = "presentation";
    const button = document.createElement("button");
    button.type = "button";
    button.id = `checkoutAddressSuggestion-${index}`;
    button.dataset.addressSuggestion = address;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", "false");
    button.textContent = address;
    option.append(button);
    checkoutAddressSuggestions.append(option);
  });
  checkoutAddressSuggestions.hidden = addresses.length === 0;
  checkoutAddress.setAttribute("aria-expanded", String(addresses.length > 0));
}

async function loadAddressSuggestions(query) {
  const controller = new AbortController();
  addressLookupController = controller;
  const url = new URL("https://photon.komoot.io/api/");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "5");

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Photon request failed with status ${response.status}.`);
    const result = await response.json();
    if (controller.signal.aborted || checkoutAddress.value.trim() !== query) return;

    const addresses = (Array.isArray(result.features) ? result.features : [])
      .map((feature) => formatPhotonAddress(feature.properties || {}))
      .filter(Boolean);
    renderAddressSuggestions(addresses);
    addressAutocompleteStatus.textContent = addresses.length
      ? "Pilih saran alamat, atau lanjutkan mengetik."
      : "Saran tidak ditemukan. Kamu tetap bisa mengetik alamat secara manual.";
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("Address autocomplete failed:", error);
    addressAutocompleteStatus.textContent = "Saran alamat tidak tersedia. Kamu tetap bisa mengetik alamat secara manual.";
  } finally {
    if (addressLookupController === controller) addressLookupController = null;
  }
}

function scheduleAddressSuggestions() {
  hideAddressSuggestions();
  const query = checkoutAddress.value.trim();
  if (query.length < 3) {
    addressAutocompleteStatus.textContent = "";
    return;
  }

  addressAutocompleteStatus.textContent = "Mencari saran alamat...";
  addressLookupTimer = setTimeout(() => {
    addressLookupTimer = null;
    void loadAddressSuggestions(query);
  }, 400);
}

function openCheckoutModal() {
  if (!customerCart.length) {
    showAppNotification("Keranjang masih kosong.");
    return;
  }

  closeReceiptModal();
  hideAddressSuggestions();
  checkoutAddress.value = "";
  addressAutocompleteStatus.textContent = "";
  if (checkoutMessage) checkoutMessage.textContent = "";
  renderCheckoutOrderPreview();
  updateCheckoutSummary();
  renderCheckoutPaymentDetails();
  checkoutModal.classList.remove("hidden");
  checkoutModal.setAttribute("aria-hidden", "false");
}

function closeCheckoutModal() {
  hideAddressSuggestions();
  checkoutModal.classList.add("hidden");
  checkoutModal.setAttribute("aria-hidden", "true");
}

function handleCustomerCheckout() {
  if (!customerCart.length) {
    showAppNotification("Keranjang masih kosong.");
    return;
  }

  openCheckoutModal();
}

async function finalizeCustomerCheckout() {
  const customerNameValue = customerPortalName ? customerPortalName.value.trim() : "";
  const customerPhoneValue = customerPortalPhone ? customerPortalPhone.value.trim() : "";
  const shippingMethod = document.querySelector('input[name="shippingMethod"]:checked')?.value || "GoSend";
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash";
  const selectedBank = selectedDemoBank;
  const selectedWallet = selectedDemoWallet;
  const deliveryAddress = checkoutAddress.value.trim();

  if (!deliveryAddress || deliveryAddress.length > 500) {
    if (checkoutMessage) checkoutMessage.textContent = "Alamat pengiriman wajib diisi (maksimal 500 karakter).";
    checkoutAddress.focus();
    return;
  }
  if (!customerNameValue || customerNameValue.length > 100) {
    if (checkoutMessage) checkoutMessage.textContent = "Nama customer wajib diisi (maksimal 100 karakter).";
    customerPortalName.focus();
    return;
  }
  if (!/^\d{7,15}$/.test(customerPhoneValue)) {
    if (checkoutMessage) checkoutMessage.textContent = "Nomor HP harus berisi 7–15 angka.";
    customerPortalPhone.focus();
    return;
  }
  if (!customerCart.length) {
    if (checkoutMessage) checkoutMessage.textContent = "Keranjang masih kosong.";
    return;
  }

  confirmCheckoutBtn.disabled = true;
  if (checkoutMessage) checkoutMessage.textContent = "Memproses checkout...";
  try {
    const result = await apiRequest("/api/customer/checkout", {
      method: "POST",
      body: {
        customerName: customerNameValue,
        customerPhone: customerPhoneValue,
        deliveryAddress,
        shippingMethod,
        paymentMethod,
        items: customerCart.map((item) => ({ id: item.id, quantity: item.qty })),
      },
    });

    if (!result.order?.id || !result.paymentToken) {
      throw new Error("Server tidak mengembalikan informasi pembayaran.");
    }

    paymentCredentials = paymentCredentials.filter((entry) => entry.orderId !== result.order.id);
    paymentCredentials.unshift({
      orderId: result.order.id,
      token: result.paymentToken,
      bank: selectedBank,
      wallet: selectedWallet,
    });
    localStorage.setItem(STORAGE_KEYS.paymentCredentials, JSON.stringify(paymentCredentials));
    customerCart = [];
    closeCheckoutModal();
    renderAll();

    let inventoryRefreshError = null;
    try {
      await loadMedicinesFromApi();
    } catch (error) {
      console.error("Inventory refresh after checkout failed:", error);
      inventoryRefreshError = error;
    }

    showView("payments");
    await loadCustomerPayments();
    if (inventoryRefreshError && customerPaymentsMessage) {
      customerPaymentsMessage.textContent = "Pesanan dibuat, tetapi stok terbaru belum dapat dimuat. Segarkan halaman atau coba muat ulang nanti.";
    }
  } catch (error) {
    console.error("Checkout failed:", error);
    if (checkoutMessage) checkoutMessage.textContent = error.message || "Checkout tidak dapat diproses.";
  } finally {
    confirmCheckoutBtn.disabled = false;
  }
}

function buildReceiptMarkup(receipt) {
  const itemsMarkup = receipt.items
    .map(
      (item) => `
        <div class="receipt-item conventional-item">
          <div class="receipt-item-main">
            <span class="item-name">${escapeHtml(item.name)} x${Number(item.qty)}</span>
            <span class="item-expiry">Expired: ${escapeHtml(formatDate(item.expiry))}</span>
          </div>
          <div class="receipt-item-price">
            <span>${formatCurrency(item.unitPrice)} / item</span>
            <strong>${formatCurrency(item.subtotal)}</strong>
          </div>
        </div>
      `
    )
    .join("");

  const statusValue = receipt.status || receipt.paymentStatus || "Sudah Dibayar";
  const purchaseTime = receipt.createdAt ? formatTimestamp(receipt.createdAt) : receipt.date || "-";

  return `
    <div class="receipt-paper">
      <div class="receipt-top">
        <h5>Smart Medicine</h5>
        <p>Apotek • ${escapeHtml(receipt.date)}</p>
        <p>Waktu pembelian: ${escapeHtml(purchaseTime)}</p>
      </div>

      <div class="receipt-detail">
        <div class="receipt-detail-row"><span>Pelanggan:</span> <strong>${escapeHtml(receipt.customer || "Umum")}</strong></div>
        <div class="receipt-detail-row"><span>Alamat:</span> <strong>${escapeHtml(receipt.deliveryAddress || "-")}</strong></div>
        <div class="receipt-detail-row"><span>Jasa kirim:</span> <strong>${escapeHtml(receipt.shippingMethod || "GoSend")}</strong></div>
        <div class="receipt-detail-row"><span>Metode bayar:</span> <strong>${escapeHtml(receipt.paymentMethod || "Cash")}</strong></div>
        <div class="receipt-detail-row"><span>Status:</span> <strong>${escapeHtml(statusValue)}</strong></div>
      </div>

      ${itemsMarkup}

      <div class="receipt-total">
        <span>Total</span>
        <span>${formatCurrency(receipt.total)}</span>
      </div>
    </div>
  `;
}

function buildDigitalReceiptMarkup(receipt) {
  const itemsMarkup = receipt.items
    .map(
      (item) => `
        <div class="receipt-item digital-item">
          <div class="receipt-item-main">
            <span class="item-name">${escapeHtml(item.name)} x${Number(item.qty)}</span>
            <span class="item-expiry">Expired: ${escapeHtml(formatDate(item.expiry))}</span>
          </div>
          <div class="receipt-item-price">
            <span>${formatCurrency(item.unitPrice)}</span>
            <strong>${formatCurrency(item.subtotal)}</strong>
          </div>
        </div>
      `
    )
    .join("");

  const statusValue = receipt.status || receipt.paymentStatus || "Sudah Dibayar";
  const customerText = escapeHtml(receipt.customer || "Umum");
  const addressText = escapeHtml(receipt.deliveryAddress || "Pembelian langsung di toko");
  const purchaseTime = receipt.createdAt ? formatTimestamp(receipt.createdAt) : receipt.date || "-";

  return `
    <div class="receipt-digital">
      <div class="qr-box" aria-hidden="true"></div>
      <div class="receipt-top digital-header">
        <h5>Invoice Digital</h5>
        <p>Nomor: ${escapeHtml(receipt.id)}</p>
        <p>Waktu pembelian: ${escapeHtml(purchaseTime)}</p>
      </div>

      <div class="receipt-detail digital-detail">
        <div class="receipt-detail-row"><span>Pelanggan:</span> <strong>${customerText}</strong></div>
        <div class="receipt-detail-row"><span>Alamat:</span> <strong>${addressText}</strong></div>
        <div class="receipt-detail-row"><span>Metode bayar:</span> <strong>${escapeHtml(receipt.paymentMethod || "Cash")}</strong></div>
        <div class="receipt-detail-row"><span>Status:</span> <strong>${escapeHtml(statusValue)}</strong></div>
      </div>

      ${itemsMarkup}

      <div class="receipt-total digital-total">
        <span>Total bayar</span>
        <span>${formatCurrency(receipt.total)}</span>
      </div>
    </div>
  `;
}

function renderAdminCart() {
  if (!adminCartList || !saleCartTotal) return;

  if (!adminCart.length) {
    adminCartList.innerHTML = '<div class="empty-state">Belum ada barang yang dipilih.</div>';
    saleCartTotal.textContent = formatCurrency(0);
    return;
  }

  adminCartList.innerHTML = adminCart
    .map(
      (item) => `
        <div class="cart-item">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <small>${formatCurrency(item.price)} / pcs • ${formatDate(item.expiry)}</small>
          </div>
          <div class="cart-item-actions">
            <button class="icon-btn minus-btn" data-admin-cart-action="decrease" data-id="${item.id}" type="button">-</button>
            <span>${item.qty}</span>
            <button class="icon-btn plus-btn" data-admin-cart-action="increase" data-id="${item.id}" type="button">+</button>
          </div>
        </div>
      `
    )
    .join("");

  const total = adminCart.reduce((sum, item) => sum + item.price * item.qty, 0);
  saleCartTotal.textContent = formatCurrency(total);
}

function addAdminCartItem(medicineId, quantity = 1) {
  const medicine = medicines.find((item) => item.id === Number(medicineId));
  if (!medicine) return;

  const requestedQty = Number(quantity) || 1;
  if (!Number.isFinite(requestedQty) || requestedQty <= 0) {
    showAppNotification("Jumlah barang harus lebih dari 0.");
    return;
  }

  if (Number(medicine.stock || 0) <= 0) {
    showAppNotification("Stok obat sudah habis.");
    return;
  }

  const existingItem = adminCart.find((item) => item.id === medicine.id);
  const nextQty = (existingItem ? existingItem.qty : 0) + requestedQty;

  if (nextQty > Number(medicine.stock || 0)) {
    showAppNotification(`Stok untuk ${medicine.name} hanya tersisa ${medicine.stock}.`);
    return;
  }

  if (existingItem) {
    existingItem.qty = nextQty;
  } else {
    adminCart.push({ id: medicine.id, name: medicine.name, price: medicine.price, expiry: medicine.expiry, qty: requestedQty });
  }

  renderAdminCart();
  if (saleMedicineSelect) {
    saleMedicineSelect.value = String(medicine.id);
  }
}

function updateAdminCartItem(medicineId, delta) {
  const itemIndex = adminCart.findIndex((entry) => entry.id === Number(medicineId));
  if (itemIndex === -1) return;

  const item = adminCart[itemIndex];
  const medicine = medicines.find((entry) => entry.id === item.id);
  const nextQty = item.qty + delta;

  if (nextQty <= 0) {
    adminCart.splice(itemIndex, 1);
    renderAdminCart();
    return;
  }

  if (medicine && nextQty > Number(medicine.stock || 0)) {
    showAppNotification(`Stok untuk ${medicine.name} hanya tersisa ${medicine.stock}.`);
    return;
  }

  item.qty = nextQty;
  renderAdminCart();
}

function clearAdminCart() {
  adminCart = [];
  renderAdminCart();
}

function renderSalesProducts() {
  const list = document.getElementById("salesProductList");
  if (!list) return;

  list.innerHTML = medicines
    .map((item) => {
      const expiredStatus = getExpiryStatus(item.expiry);
      const disabled = Number(item.stock || 0) <= 0 ? "disabled" : "";
      return `
        <article class="sales-product-card">
          <div class="product-info">
            <strong>${escapeHtml(item.name)}</strong>
            <span class="product-category">${escapeHtml(item.category)}</span>
            <small class="product-expiry ${expiredStatus.level}">${escapeHtml(expiredStatus.label)}</small>
            <small class="product-stock">Stok: ${Number(item.stock)}</small>
          </div>
          <div class="product-meta">
            <span class="product-price">${formatCurrency(item.price)}</span>
            <button class="primary-btn product-btn" data-sale-product="${item.id}" ${disabled} type="button">Tambah</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSaleOptions() {
  if (!saleMedicineSelect) return;

  saleMedicineSelect.innerHTML = medicines
    .map((item) => `<option value="${item.id}">${escapeHtml(item.name)} • ${Number(item.stock)} pcs</option>`)
    .join("");

  if (!medicines.length) {
    saleMedicineSelect.innerHTML = '<option value="">Tidak ada obat</option>';
  }
}

function showView(viewName) {
  setCustomerCartOpen(false);
  const activeView = currentRole === "customer"
    ? (["history", "payments"].includes(viewName) ? viewName : "customer")
    : viewName;
  if (currentRole !== "customer") currentAdminView = activeView;
  const activeNavView = ["inventory-medicine-form", "inventory-restock"].includes(activeView)
    ? "inventory"
    : activeView;

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === activeNavView);
  });

  pageSections.forEach((section) => {
    section.classList.toggle("active", section.dataset.page === activeView);
  });
  if (activeView === "history") renderCustomerPurchaseHistory();
}

function setRole(role) {
  currentRole = role;
  document.body.dataset.role = role;

  roleButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.role === role);
  });

  showView(role === "customer" ? "customer" : currentAdminView);
}

function setSidebarOpen(isOpen) {
  const isMobile = window.matchMedia("(max-width: 980px)").matches;
  const shouldOpen = isMobile && isOpen;
  appShell.classList.toggle("sidebar-open", shouldOpen);
  document.body.classList.toggle("sidebar-open", shouldOpen);
  sidebarToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  sidebarToggleBtn.setAttribute("aria-label", shouldOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
  sidebar.setAttribute("aria-hidden", String(isMobile && !shouldOpen));
  sidebar.inert = isMobile && !shouldOpen;
  sidebarBackdrop.setAttribute("aria-hidden", String(!shouldOpen));
}

function closeMobileSidebar() {
  setSidebarOpen(false);
}

function setCustomerCartOpen(isOpen) {
  if (!customerCartPanel) return;
  const shouldOpen = isOpen;
  const wasOpen = customerCartPanel.classList.contains("is-open");

  customerCartPanel.classList.toggle("is-open", shouldOpen);
  customerCartPanel.setAttribute("aria-hidden", String(!shouldOpen));
  customerCartPanel.setAttribute("aria-modal", String(shouldOpen));
  customerCartPanel.inert = !shouldOpen;
  customerCartBackdrop.classList.toggle("is-open", shouldOpen);
  customerCartBackdrop.setAttribute("aria-hidden", String(!shouldOpen));
  customerCartToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  document.body.classList.toggle("customer-cart-open", shouldOpen);

  if (shouldOpen) {
    customerCartPanel.scrollTop = 0;
    customerCartCloseBtn.focus();
  } else if (wasOpen) {
    customerCartToggleBtn.focus();
  }
}

function closeCustomerCart() {
  setCustomerCartOpen(false);
}

function setSidebarWelcomeName(name) {
  sidebarWelcomeName.textContent = name || "Pelanggan";
}

async function loadCustomerWelcome() {
  try {
    const result = await apiRequest("/api/profile");
    setSidebarWelcomeName(result.profile.fullName || result.profile.username);
  } catch (error) {
    console.error("Could not load customer welcome profile:", error);
    setSidebarWelcomeName("Pelanggan");
  }
}

function setAuthMessage(message, isError = false) {
  if (!authMessage) return;
  authMessage.textContent = message;
  authMessage.classList.toggle("error", isError);
}

function showAuthForm(formName) {
  const isRegister = formName === "register";
  loginForm.classList.toggle("hidden", isRegister);
  registerForm.classList.toggle("hidden", !isRegister);
  showRegisterBtn.classList.toggle("hidden", isRegister);
  showLoginBtn.classList.toggle("hidden", !isRegister);
  setAuthMessage("");
}

async function openAppForRole(role) {
  if (!["admin", "customer"].includes(role)) throw new Error("Peran akun tidak valid.");

  await loadMedicinesFromApi();
  localStorage.removeItem(STORAGE_KEYS.auth);
  setAuthMessage("");
  currentRole = role;
  setRole(role);
  showView(role === "customer" ? "customer" : currentAdminView);
  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  if (role === "customer") {
    void loadCustomerWelcome();
    await loadCustomerPayments();
  }
  if (role === "admin") {
    await loadAdminPayments();
    if (currentAdminView === "reports") await loadAdminReports();
  }
}

async function handleLoginSubmit(event) {
  event.preventDefault();

  const username = loginUsername.value.trim();
  const password = loginPassword.value;
  setAuthMessage("Sedang masuk...");

  try {
    const result = await apiRequest("/api/auth", {
      method: "POST",
      body: { action: "login", username, password },
    });
    await openAppForRole(result.role);
  } catch (error) {
    console.error("Login failed:", error);
    setAuthMessage(error.message || "Login tidak berhasil.", true);
  }
}

async function handleRegisterSubmit(event) {
  event.preventDefault();
  const email = registerEmail.value.trim();
  const username = registerUsername.value.trim().toLowerCase();
  const password = registerPassword.value;
  if (password !== registerPasswordConfirm.value) {
    setAuthMessage("Konfirmasi password tidak sama.", true);
    return;
  }

  setAuthMessage("Sedang membuat akun...");
  try {
    const result = await apiRequest("/api/auth", {
      method: "POST",
      body: {
        action: "register",
        fullName: registerFullName.value.trim(),
        username,
        email,
        password,
      },
    });

    registerForm.reset();
    showAuthForm("login");
    loginUsername.value = username || email;
    setAuthMessage(result.message || (result.requiresEmailConfirmation
      ? "Akun dibuat. Verifikasi email sebelum login."
      : "Akun berhasil dibuat. Silakan login."));
  } catch (error) {
    console.error("Registration failed:", error);
    setAuthMessage(error.message || "Pendaftaran tidak berhasil.", true);
  }
}

function closeSettingsMenu() {
  if (!settingsMenu) return;
  settingsMenu.classList.add("hidden");
  if (settingsToggleBtn) {
    settingsToggleBtn.setAttribute("aria-expanded", "false");
  }
}

function toggleSettingsMenu() {
  if (!settingsMenu || !settingsToggleBtn) return;
  const isHidden = settingsMenu.classList.contains("hidden");
  settingsMenu.classList.toggle("hidden", !isHidden);
  settingsToggleBtn.setAttribute("aria-expanded", String(isHidden));
}

function setProfileMessage(message, isError = false) {
  profileMessage.textContent = message;
  profileMessage.classList.toggle("error", isError);
}

function closeProfileModal() {
  profileModal.classList.add("hidden");
  profileModal.setAttribute("aria-hidden", "true");
}

function openHelpModal() {
  helpModal.querySelectorAll("[data-help-role]").forEach((section) => {
    section.classList.toggle("hidden", section.dataset.helpRole !== currentRole);
  });
  helpModal.classList.remove("hidden");
  helpModal.setAttribute("aria-hidden", "false");
  closeHelpActionBtn.focus();
}

function closeHelpModal() {
  helpModal.classList.add("hidden");
  helpModal.setAttribute("aria-hidden", "true");
  if (settingsToggleBtn) settingsToggleBtn.focus();
}

function showNextNotification() {
  const notification = notificationQueue.shift();
  if (!notification) return;

  activeNotificationResolve = notification.resolve;
  notificationTitle.textContent = notification.title;
  notificationMessage.textContent = notification.message;
  cancelNotificationBtn.hidden = !notification.confirmation;
  confirmNotificationBtn.textContent = notification.confirmLabel;
  notificationModal.classList.remove("hidden");
  notificationModal.setAttribute("aria-hidden", "false");
  (notification.confirmation ? cancelNotificationBtn : confirmNotificationBtn).focus();
}

function queueNotification(message, { title = "Pemberitahuan", confirmation = false, confirmLabel = "Mengerti" } = {}) {
  return new Promise((resolve) => {
    if (notificationModal.classList.contains("hidden") && notificationQueue.length === 0) {
      notificationReturnFocus = document.activeElement;
    }
    notificationQueue.push({ message, title, confirmation, confirmLabel, resolve });
    if (notificationModal.classList.contains("hidden")) showNextNotification();
  });
}

function closeNotificationModal(result = false) {
  if (notificationModal.classList.contains("hidden")) return;
  notificationModal.classList.add("hidden");
  notificationModal.setAttribute("aria-hidden", "true");

  const resolve = activeNotificationResolve;
  activeNotificationResolve = null;
  if (resolve) resolve(result);

  if (notificationQueue.length) {
    showNextNotification();
    return;
  }

  if (notificationReturnFocus && notificationReturnFocus.isConnected && typeof notificationReturnFocus.focus === "function") {
    notificationReturnFocus.focus();
  }
  notificationReturnFocus = null;
}

function showAppNotification(message, title = "Pemberitahuan") {
  void queueNotification(message, { title });
}

function showAppConfirmation(message, confirmLabel = "Ya") {
  return queueNotification(message, { title: "Konfirmasi", confirmation: true, confirmLabel });
}

async function openProfileModal() {
  profileForm.reset();
  passwordChangeForm.reset();
  setProfileMessage("Memuat profil...");
  setPasswordChangeMessage("");
  profileModal.classList.remove("hidden");
  profileModal.setAttribute("aria-hidden", "false");

  try {
    const result = await apiRequest("/api/profile");
    profileName.value = result.profile.fullName;
    profileUsername.value = result.profile.username || "";
    profileEmail.value = result.profile.email;
    setProfileMessage("");
    profileName.focus();
  } catch (error) {
    console.error("Could not load profile:", error);
    setProfileMessage(error.message || "Profil tidak dapat dimuat.", true);
  }
}

function setPasswordChangeMessage(message, isError = false) {
  passwordChangeMessage.textContent = message;
  passwordChangeMessage.classList.toggle("error", isError);
}

async function handleProfileSubmit(event) {
  event.preventDefault();
  saveProfileBtn.disabled = true;
  setProfileMessage("Menyimpan perubahan...");

  try {
    const result = await apiRequest("/api/profile", {
      method: "PATCH",
      body: {
        fullName: profileName.value.trim(),
        username: profileUsername.value.trim().toLowerCase(),
      },
    });
    profileName.value = result.profile.fullName;
    profileUsername.value = result.profile.username;
    setSidebarWelcomeName(result.profile.fullName);
    setProfileMessage("Profil berhasil diperbarui.");
  } catch (error) {
    console.error("Could not update profile:", error);
    setProfileMessage(error.message || "Profil tidak dapat disimpan.", true);
  } finally {
    saveProfileBtn.disabled = false;
  }
}

async function handlePasswordChangeSubmit(event) {
  event.preventDefault();
  if (newPassword.value !== confirmNewPassword.value) {
    setPasswordChangeMessage("Konfirmasi password baru tidak sama.", true);
    return;
  }

  changePasswordBtn.disabled = true;
  setPasswordChangeMessage("Memperbarui password...");
  try {
    await apiRequest("/api/profile", {
      method: "PATCH",
      body: {
        action: "change-password",
        currentPassword: currentPassword.value,
        newPassword: newPassword.value,
      },
    });
    passwordChangeForm.reset();
    setPasswordChangeMessage("Password berhasil diperbarui.");
  } catch (error) {
    console.error("Could not change password:", error);
    setPasswordChangeMessage(error.message || "Password tidak dapat diperbarui.", true);
  } finally {
    changePasswordBtn.disabled = false;
  }
}

async function handleLogout() {
  closeReceiptModal();
  closeCheckoutModal();
  closeProfileModal();
  closeSettingsMenu();
  closeMobileSidebar();
  localStorage.removeItem(STORAGE_KEYS.auth);
  let logoutFailed = false;
  try {
    await apiRequest("/api/auth", { method: "DELETE" });
  } catch (error) {
    console.error("Logout request failed:", error);
    logoutFailed = true;
  }
  currentRole = "admin";
  setRole("admin");
  loginScreen.classList.remove("hidden");
  appShell.classList.add("hidden");
  showAuthForm("login");
  setAuthMessage(logoutFailed
    ? "Sesi lokal ditutup, tetapi server tidak mengonfirmasi logout. Coba lagi atau tutup browser."
    : "Silakan login kembali untuk masuk ke sistem.", logoutFailed);
  loginForm.reset();
}

async function restoreAuthSession() {
  closeReceiptModal();
  closeCheckoutModal();
  localStorage.removeItem(STORAGE_KEYS.auth);
  appShell.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  closeMobileSidebar();

  try {
    const result = await apiRequest("/api/auth");
    const role = result.role;
    if (!["admin", "customer"].includes(role)) throw new Error("Peran akun tidak valid.");
    await loadMedicinesFromApi();
    currentRole = role;
    setRole(role);
    appShell.classList.remove("hidden");
    loginScreen.classList.add("hidden");
    showView(role === "customer" ? "customer" : currentAdminView);
    if (role === "customer") {
      void loadCustomerWelcome();
      await loadCustomerPayments();
    }
    if (role === "admin") {
      await loadAdminPayments();
      if (currentAdminView === "reports") await loadAdminReports();
    }
  } catch (error) {
    if (error.status !== 401) {
      console.error("Could not restore session:", error);
      setAuthMessage(error.message || "Backend tidak tersedia.", true);
    }
  }
}

function openReceiptModal(receipt = currentReceipt) {
  if (!receipt) return;
  currentReceipt = receipt;

  const modalTitle = document.getElementById("receiptModalTitle");
  const isDigitalReceipt = receipt.shippingMethod === "Offline" || receipt.paymentMethod === "QRIS" || receipt.deliveryAddress === "Pembelian langsung di toko";

  receiptModalContent.innerHTML = isDigitalReceipt ? buildDigitalReceiptMarkup(receipt) : buildReceiptMarkup(receipt);
  if (modalTitle) {
    modalTitle.textContent = isDigitalReceipt ? "Struk Digital" : "Struk Pembelian";
  }

  receiptModal.classList.remove("hidden");
  receiptModal.setAttribute("aria-hidden", "false");
}

function closeReceiptModal() {
  receiptModal.classList.add("hidden");
  receiptModal.setAttribute("aria-hidden", "true");
}

function openMedicineForm(mode, item = null) {
  showView("inventory-medicine-form");
  if (mode === "create") {
    medicineFormTitle.textContent = "Tambah Obat";
    medicineForm.reset();
    formFields.id.value = "";
    formFields.category.value = "Analgesik";
    formFields.status.value = "Tersedia";
    setExpiryWarningMessage(formFields.expiry.value);
    return;
  }

  medicineFormTitle.textContent = "Edit Obat";
  formFields.id.value = item.id;
  formFields.name.value = item.name;
  formFields.category.value = item.category;
  formFields.entryDate.value = item.entryDate || "";
  formFields.stock.value = item.stock;
  formFields.costPrice.value = hasValidCost(item.costPrice) ? item.costPrice : "";
  formFields.price.value = item.price;
  formFields.expiry.value = item.expiry;
  formFields.status.value = item.status;
  setExpiryWarningMessage(formFields.expiry.value);
}

function closeMedicineForm() {
  medicineForm.reset();
  if (expiryWarning) {
    expiryWarning.textContent = "";
    expiryWarning.classList.add("hidden");
  }
  showView("inventory");
}

function setExpiryWarningMessage(dateString) {
  if (!expiryWarning || !dateString) {
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiryDate = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(expiryDate.getTime())) {
    expiryWarning.textContent = "";
    expiryWarning.classList.add("hidden");
    return;
  }

  const daysLeft = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));

  if (daysLeft < 0) {
    expiryWarning.textContent = "Peringatan: tanggal expired sudah lewat. Obat ini sudah kadaluarsa.";
    expiryWarning.classList.remove("hidden");
    expiryWarning.classList.add("expired");
    return;
  }

  if (daysLeft <= 30) {
    expiryWarning.textContent = `Peringatan: obat akan kadaluarsa dalam ${daysLeft} hari.`;
    expiryWarning.classList.remove("hidden");
    expiryWarning.classList.remove("expired");
    return;
  }

  expiryWarning.textContent = "";
  expiryWarning.classList.add("hidden");
  expiryWarning.classList.remove("expired");
}

async function handleSaveMedicine(event) {
  event.preventDefault();

  let payload = {
    id: Number(formFields.id.value) || Date.now(),
    name: formFields.name.value.trim(),
    category: formFields.category.value,
    entryDate: formFields.entryDate.value,
    stock: Number(formFields.stock.value) || 0,
    costPrice: Number(formFields.costPrice.value),
    price: Number(formFields.price.value) || 0,
    expiry: formFields.expiry.value,
    status: formFields.status.value,
  };

  if (!payload.name || !payload.entryDate || !payload.expiry) return;
  if (!hasValidCost(formFields.costPrice.value)) {
    showAppNotification("Harga Pokok (HPP) wajib diisi untuk menghitung laba.");
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiryDate = new Date(`${payload.expiry}T00:00:00`);
  if (!Number.isNaN(expiryDate.getTime()) && expiryDate < today) {
    setExpiryWarningMessage(payload.expiry);
    showAppNotification("Tanggal expired sudah lewat. Mohon periksa kembali tanggal kadaluarsa obat.");
    return;
  }

  setExpiryWarningMessage(payload.expiry);
  payload.status = recalcStatus(payload.stock);

  const existingIndex = medicines.findIndex((item) => item.id === payload.id);
  try {
    const result = await apiRequest("/api/medicines", {
      method: existingIndex >= 0 ? "PATCH" : "POST",
      body: payload,
    });
    payload = mapMedicineFromApi(result.medicine);
  } catch (error) {
    console.error("Could not save medicine:", error);
    showAppNotification(error.message || "Obat tidak dapat disimpan.", "Gagal menyimpan obat");
    return;
  }

  if (existingIndex >= 0) {
    medicines[existingIndex] = payload;
  } else {
    medicines.unshift(payload);
    addInventoryLog("in", payload.name, payload.stock, `Obat baru ditambahkan pada ${formatDate(payload.entryDate)}`);
  }

  saveState(STORAGE_KEYS.medicines, medicines);
  renderAll();
  closeMedicineForm();
}

function renderRestockOptions() {
  if (!restockMedicineSelect) return;

  const medicinesToRestock = medicines.filter((item) => Number(item.stock) < 20);
  const selectedId = restockMedicineSelect.value;
  restockMedicineSelect.innerHTML = medicinesToRestock.length
    ? medicinesToRestock.map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join("")
    : '<option value="">Tidak ada obat yang perlu direstok</option>';
  restockMedicineSelect.disabled = medicinesToRestock.length === 0;
  restockForm.querySelector('[type="submit"]').disabled = medicinesToRestock.length === 0;

  if (medicinesToRestock.some((item) => String(item.id) === selectedId)) {
    restockMedicineSelect.value = selectedId;
  }
}

async function handleRestockSubmit(event) {
  event.preventDefault();

  const medicine = medicines.find((item) => item.id === Number(restockMedicineSelect.value));
  if (!medicine) {
    showAppNotification("Pilih obat yang akan direstok.");
    return;
  }

  const qty = Number(restockQuantity.value);
  if (!Number.isSafeInteger(qty) || qty <= 0) {
    showAppNotification("Jumlah restok harus berupa bilangan bulat lebih dari 0.");
    return;
  }

  const expiryDate = new Date(`${restockExpiryDate.value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (!restockExpiryDate.value || Number.isNaN(expiryDate.getTime()) || expiryDate < today) {
    showAppNotification("Tanggal expired baru wajib valid dan tidak boleh sudah lewat.");
    return;
  }

  try {
    const result = await apiRequest("/api/admin/stock", {
      method: "POST",
      body: { adjustments: [{ id: medicine.id, delta: qty, expiryDate: restockExpiryDate.value }] },
    });
    const updated = result.medicines.map(mapMedicineFromApi).find((item) => item.id === medicine.id);
    if (!updated) throw new Error("Server tidak mengembalikan stok terbaru.");
    medicines = medicines.map((item) => item.id === medicine.id ? updated : item);
  } catch (error) {
    console.error("Could not restock medicine:", error);
    showAppNotification(error.message || "Stok tidak dapat diperbarui.", "Restok gagal");
    return;
  }

  addInventoryLog("in", medicine.name, qty, "Penambahan stok dan pembaruan tanggal expired");
  saveState(STORAGE_KEYS.medicines, medicines);
  renderAll();
  restockForm.reset();
  restockQuantity.value = "10";
  showView("inventory");
}

async function handleSaleSubmit(event) {
  event.preventDefault();

  if (!medicines.length) {
    showAppNotification("Belum ada obat di inventory.");
    return;
  }

  const paymentMethod = salePaymentMethod ? salePaymentMethod.value : "Cash";
  const customer = customerName.value.trim() || "Umum";
  const customerPhoneValue = customerPhone ? customerPhone.value.trim() : "";
  const customerLabel = customerPhoneValue ? `${customer} (${customerPhoneValue})` : customer;

  const saleEntries = adminCart.length
    ? adminCart.map((item) => ({
        id: item.id,
        name: item.name,
        qty: Number(item.qty) || 0,
        price: Number(item.price) || 0,
        expiry: item.expiry,
      }))
    : (() => {
        if (!saleMedicineSelect || !saleQuantity) {
          showAppNotification("Tambah obat terlebih dahulu dari katalog di sebelah kiri.");
          return [];
        }

        const medicineId = Number(saleMedicineSelect.value);
        const medicine = medicines.find((item) => item.id === medicineId);
        const qty = Number(saleQuantity.value);

        if (!medicine) {
          showAppNotification("Obat tidak ditemukan.");
          return [];
        }

        if (!Number.isSafeInteger(qty) || qty <= 0) {
          showAppNotification("Jumlah harus berupa bilangan bulat lebih dari 0.");
          return [];
        }

        if (qty > medicine.stock) {
          showAppNotification(`Stok tidak cukup. Sisa stok: ${medicine.stock}`);
          return [];
        }

        return [{ id: medicine.id, name: medicine.name, qty, price: medicine.price, expiry: medicine.expiry }];
      })();

  if (!saleEntries.length) return;

  const validEntries = saleEntries.filter((entry) => entry && Number(entry.qty) > 0);
  if (!validEntries.length) {
    showAppNotification("Keranjang transaksi masih kosong.");
    return;
  }

  const invalidStock = validEntries.find((entry) => {
    const medicine = medicines.find((item) => item.id === entry.id);
    return medicine && Number(entry.qty) > Number(medicine.stock || 0);
  });

  if (invalidStock) {
    showAppNotification(`Stok tidak cukup untuk ${invalidStock.name}.`);
    return;
  }

  try {
    const result = await apiRequest("/api/admin/stock", {
      method: "POST",
      body: {
        adjustments: validEntries.map((entry) => ({ id: entry.id, delta: -Number(entry.qty) })),
      },
    });
    const updatedMedicines = result.medicines.map(mapMedicineFromApi);
    medicines = medicines.map((item) => updatedMedicines.find((updated) => updated.id === item.id) || item);
  } catch (error) {
    console.error("Could not update stock for sale:", error);
    showAppNotification(error.message || "Penjualan tidak dapat diproses.", "Penjualan gagal");
    return;
  }

  validEntries.forEach((entry) => {
    const medicine = medicines.find((item) => item.id === entry.id);
    if (!medicine) return;

    addInventoryLog("out", medicine.name, Number(entry.qty), `Penjualan offline ke ${customerLabel} via ${paymentMethod}`);
  });

  const items = validEntries.map((entry) => {
    const medicine = medicines.find((item) => item.id === entry.id);
    const subtotal = Number(entry.qty) * Number(entry.price);
    return {
      name: entry.name,
      category: medicine?.category || "",
      qty: Number(entry.qty),
      unitPrice: Number(entry.price),
      unitCost: hasValidCost(medicine?.costPrice) ? Number(medicine.costPrice) : null,
      expiry: entry.expiry,
      subtotal,
    };
  });

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);
  const createdAt = new Date();
  const newSale = {
    id: `TRX-${Date.now().toString().slice(-6)}`,
    date: createdAt.toISOString().slice(0, 10),
    createdAt: createdAt.toISOString(),
    customer: customerLabel,
    phone: customerPhoneValue,
    total,
    shippingMethod: "Offline",
    paymentMethod,
    deliveryAddress: "Pembelian langsung di toko",
    items,
    status: "Sudah Dibayar",
    paymentStatus: "Lunas",
    deliveryStatus: "Selesai",
  };

  transactions.unshift(newSale);
  currentReceipt = newSale;
  if (adminCart.length) {
    adminCart = [];
  }

  saveState(STORAGE_KEYS.medicines, medicines);
  saveState(STORAGE_KEYS.sales, transactions);
  renderAll();
  openReceiptModal(newSale);

  saleForm.reset();
  if (customerPhone) {
    customerPhone.value = "";
  }
  if (saleQuantity) {
    saleQuantity.value = 1;
  }
  if (salePaymentMethod) {
    salePaymentMethod.value = "Cash";
  }
}

async function handleTableClick(event) {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;

  const id = Number(actionEl.dataset.id);
  const medicine = medicines.find((item) => item.id === id);
  if (!medicine) return;

  if (actionEl.dataset.action === "edit") {
    openMedicineForm("edit", medicine);
    return;
  }

  if (actionEl.dataset.action === "delete") {
    const confirmed = await showAppConfirmation(`Hapus ${medicine.name} dari inventaris?`, "Hapus");
    if (!confirmed) return;

    try {
      await apiRequest(`/api/medicines?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    } catch (error) {
      console.error("Could not remove medicine:", error);
      showAppNotification(error.message || "Obat tidak dapat dihapus.", "Gagal menghapus obat");
      return;
    }

    addInventoryLog("out", medicine.name, medicine.stock, "Data obat dihapus dari inventaris");
    medicines = medicines.filter((item) => item.id !== id);
    saveState(STORAGE_KEYS.medicines, medicines);
    renderAll();
  }
}

function renderAll() {
  closeReceiptModal();
  closeCheckoutModal();
  renderSummary();
  renderLowStock();
  renderInventoryTable();
  renderInventoryLogs();
  renderReportDashboard();
  renderSalesProducts();
  renderSaleOptions();
  renderRestockOptions();
  renderAdminCart();
  renderCustomerProducts();
  renderExpiringCustomerProducts();
  renderCustomerCart();
  renderCustomerPurchaseHistory();
  renderCustomerPayments();
  renderAdminPayments();
}

reportPeriodButtons.forEach((button) => {
  button.addEventListener("click", () => applyReportPeriod(button.dataset.reportPeriod));
});

[reportStartDate, reportEndDate].forEach((input) => {
  input.addEventListener("change", () => {
    selectedReportPeriod = "custom";
    updateReportPeriodButtons();
    renderReportDashboard();
  });
});

reportCategoryFilter.addEventListener("change", renderReportDashboard);
refreshReportBtn.addEventListener("click", () => void loadAdminReports());
resetReportFiltersBtn.addEventListener("click", () => {
  reportCategoryFilter.value = "all";
  applyReportPeriod("all");
});
printReportBtn.addEventListener("click", () => window.print());
exportPdfBtn.addEventListener("click", () => window.print());
exportExcelBtn.addEventListener("click", exportReportToExcel);

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showView(button.dataset.view);
    closeMobileSidebar();
    if (button.dataset.view === "payments") void loadCustomerPayments();
    if (button.dataset.view === "history") void loadCustomerPayments();
    if (button.dataset.view === "admin-payments") void loadAdminPayments();
    if (button.dataset.view === "admin-shipments") void loadAdminShipments();
    if (button.dataset.view === "reports" && currentRole === "admin") void loadAdminReports();
  });
});

roleButtons.forEach((button) => {
  button.addEventListener("click", () => setRole(button.dataset.role));
});

loginForm.addEventListener("submit", (event) => {
  void handleLoginSubmit(event);
});
registerForm.addEventListener("submit", (event) => {
  void handleRegisterSubmit(event);
});
showRegisterBtn.addEventListener("click", () => showAuthForm("register"));
showLoginBtn.addEventListener("click", () => showAuthForm("login"));
if (logoutBtn) {
  logoutBtn.addEventListener("click", handleLogout);
}

if (settingsToggleBtn) {
  settingsToggleBtn.addEventListener("click", toggleSettingsMenu);
}

sidebarToggleBtn.addEventListener("click", () => {
  setSidebarOpen(!appShell.classList.contains("sidebar-open"));
});
sidebarBackdrop.addEventListener("click", closeMobileSidebar);
window.addEventListener("resize", () => {
  closeMobileSidebar();
  closeCustomerCart();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!notificationModal.classList.contains("hidden")) {
      event.preventDefault();
      closeNotificationModal(false);
      return;
    }
    closeMobileSidebar();
    closeCustomerCart();
    if (!helpModal.classList.contains("hidden")) closeHelpModal();
  }
});

if (settingsMenu) {
  settingsMenu.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-setting-action]");
    if (!actionEl) return;

    const action = actionEl.dataset.settingAction;
    closeSettingsMenu();
    closeMobileSidebar();

    if (action === "logout") {
      handleLogout();
      return;
    }

    if (action === "profile") {
      if (currentRole === "customer") {
        void openProfileModal();
      } else {
        showAppNotification("Edit profil hanya tersedia untuk akun customer.");
      }
      return;
    }

    if (action === "help") {
      openHelpModal();
    }
  });
}

document.addEventListener("click", (event) => {
  if (!settingsMenu || !settingsToggleBtn) return;
  if (!settingsMenu.contains(event.target) && !settingsToggleBtn.contains(event.target)) {
    closeSettingsMenu();
  }
});

addMedicineBtn.addEventListener("click", () => openMedicineForm("create"));
restockBtn.addEventListener("click", () => showView("inventory-restock"));
closeMedicineFormBtn.addEventListener("click", closeMedicineForm);
cancelBtn.addEventListener("click", closeMedicineForm);
medicineForm.addEventListener("submit", handleSaveMedicine);
restockForm.addEventListener("submit", (event) => {
  void handleRestockSubmit(event);
});
document.querySelectorAll("[data-return-inventory]").forEach((button) => {
  button.addEventListener("click", () => showView("inventory"));
});
formFields.expiry.addEventListener("input", (event) => setExpiryWarningMessage(event.target.value));
medicineTableBody.addEventListener("click", handleTableClick);
inventoryTableBody.addEventListener("click", handleTableClick);
searchInput.addEventListener("input", renderInventoryTable);
inventorySortSelect.addEventListener("change", renderInventoryTable);
customerHeaderSearch.addEventListener("input", () => {
  customerSearch.value = customerHeaderSearch.value;
  renderCustomerProducts();
});
customerSearch.addEventListener("input", () => {
  customerHeaderSearch.value = customerSearch.value;
  renderCustomerProducts();
});
function handleCustomerProductClick(event) {
  const btn = event.target.closest("[data-customer-product]");
  if (!btn) return;
  addCustomerCartItem(btn.dataset.customerProduct);
}

customerProductList.addEventListener("click", handleCustomerProductClick);
customerExpiringTableBody.addEventListener("click", handleCustomerProductClick);

const salesProductList = document.getElementById("salesProductList");
if (salesProductList) {
  salesProductList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-sale-product]");
    if (!btn) return;
    const selectedId = Number(btn.dataset.saleProduct);
    const medicine = medicines.find((item) => item.id === selectedId);
    if (!medicine) return;

    if (saleQuantity) {
      saleQuantity.value = String(Math.max(1, Number(saleQuantity.value) || 1));
      saleQuantity.focus();
      saleQuantity.select();
    }

    addAdminCartItem(selectedId, Number(saleQuantity?.value) || 1);
    if (saleMedicineSelect) {
      saleMedicineSelect.value = String(selectedId);
    }
  });
}

if (adminCartList) {
  adminCartList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-admin-cart-action]");
    if (!btn) return;

    const delta = btn.dataset.adminCartAction === "increase" ? 1 : -1;
    updateAdminCartItem(btn.dataset.id, delta);
  });
}

if (clearSaleCartBtn) {
  clearSaleCartBtn.addEventListener("click", clearAdminCart);
}

customerCartItems.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-cart-action]");
  if (!btn) return;
  const delta = btn.dataset.cartAction === "increase" ? 1 : -1;
  updateCustomerCartItem(btn.dataset.id, delta);
});
customerPortalName.addEventListener("input", renderCustomerPurchaseHistory);
customerPortalPhone.addEventListener("input", () => {
  customerPortalPhone.value = customerPortalPhone.value.replace(/[^0-9]/g, "").slice(0, 15);
});
customerHistoryFilter.addEventListener("change", renderCustomerPurchaseHistory);
customerPurchaseHistoryList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-history-id]");
  if (!btn) return;

  const receipt = customerPurchaseHistory.find((entry) => entry.id === btn.dataset.historyId) ||
    customerOrders.map(mapOrderToReceipt).find((entry) => entry.id === btn.dataset.historyId);
  if (!receipt) return;

  openReceiptModal(receipt);
});
customerCartToggleBtn.addEventListener("click", () => {
  setCustomerCartOpen(true);
});
customerCartCloseBtn.addEventListener("click", closeCustomerCart);
customerCartBackdrop.addEventListener("click", closeCustomerCart);
customerCheckoutBtn.addEventListener("click", () => {
  closeCustomerCart();
  handleCustomerCheckout();
});
confirmCheckoutBtn.addEventListener("click", finalizeCustomerCheckout);
customerPaymentOrders.addEventListener("click", (event) => {
  const button = event.target.closest("[data-report-payment]");
  if (button) void reportCustomerPayment(button.dataset.reportPayment);
});
adminPaymentOrdersList.addEventListener("click", (event) => {
  const confirmButton = event.target.closest("[data-confirm-payment]");
  const rejectButton = event.target.closest("[data-reject-payment]");
  if (confirmButton) void updateAdminPayment(confirmButton.dataset.confirmPayment, "confirm");
  if (rejectButton) void updateAdminPayment(rejectButton.dataset.rejectPayment, "reject");
});
adminShipmentsList.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-shipment-form]");
  if (!form) return;
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  void updateAdminShipment(
    form.dataset.orderId,
    form.elements.deliveryStatus.value,
    form.elements.trackingNumber.value,
  ).finally(() => {
    if (submitButton && submitButton.isConnected) submitButton.disabled = false;
  });
});
document.getElementById("refreshCustomerPaymentsBtn").addEventListener("click", () => {
  void loadCustomerPayments();
});
document.getElementById("refreshAdminPaymentsBtn").addEventListener("click", () => {
  void loadAdminPayments();
});
refreshAdminShipmentsBtn.addEventListener("click", () => {
  void loadAdminShipments();
});
toggleDeliveredShipmentsBtn.addEventListener("click", () => {
  showDeliveredShipments = !showDeliveredShipments;
  void loadAdminShipments();
});
closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
cancelCheckoutBtn.addEventListener("click", closeCheckoutModal);
checkoutAddress.addEventListener("input", scheduleAddressSuggestions);
checkoutAddress.addEventListener("keydown", (event) => {
  if (checkoutAddressSuggestions.hidden) return;
  const options = checkoutAddressSuggestions.querySelectorAll("[data-address-suggestion]");
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setActiveAddressSuggestion(activeAddressSuggestionIndex + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    setActiveAddressSuggestion(activeAddressSuggestionIndex < 0 ? options.length - 1 : activeAddressSuggestionIndex - 1);
  } else if (event.key === "Enter" && activeAddressSuggestionIndex >= 0) {
    event.preventDefault();
    selectAddressSuggestion(options[activeAddressSuggestionIndex].dataset.addressSuggestion);
  } else if (event.key === "Escape") {
    hideAddressSuggestions();
    addressAutocompleteStatus.textContent = "";
  }
});
checkoutAddressSuggestions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-address-suggestion]");
  if (option) selectAddressSuggestion(option.dataset.addressSuggestion);
});
checkoutModal.addEventListener("click", (event) => {
  if (!event.target.closest(".address-autocomplete")) {
    hideAddressSuggestions();
    addressAutocompleteStatus.textContent = "";
  }
  if (event.target.dataset.closeCheckout === "true") {
    closeCheckoutModal();
  }
});
document.querySelectorAll('input[name="shippingMethod"]').forEach((input) => {
  input.addEventListener("change", updateCheckoutSummary);
});
document.querySelectorAll('input[name="paymentMethod"]').forEach((input) => {
  input.addEventListener("change", renderCheckoutPaymentDetails);
});
checkoutPaymentDetails.addEventListener("click", (event) => {
  const bankButton = event.target.closest("[data-demo-bank-choice]");
  const walletButton = event.target.closest("[data-demo-wallet-choice]");
  if (bankButton) selectedDemoBank = bankButton.dataset.demoBankChoice;
  if (walletButton) selectedDemoWallet = walletButton.dataset.demoWalletChoice;
  if (bankButton || walletButton) renderCheckoutPaymentDetails();
});
saleForm.addEventListener("submit", handleSaleSubmit);
receiptModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeReceipt === "true") {
    closeReceiptModal();
  }
});
closeReceiptBtn.addEventListener("click", closeReceiptModal);
closeReceiptActionBtn.addEventListener("click", closeReceiptModal);
profileForm.addEventListener("submit", (event) => {
  void handleProfileSubmit(event);
});
passwordChangeForm.addEventListener("submit", (event) => {
  void handlePasswordChangeSubmit(event);
});
closeProfileBtn.addEventListener("click", closeProfileModal);
cancelProfileBtn.addEventListener("click", closeProfileModal);
profileModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeProfile === "true") closeProfileModal();
});
helpModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeHelp === "true") closeHelpModal();
});
closeHelpBtn.addEventListener("click", closeHelpModal);
closeHelpActionBtn.addEventListener("click", closeHelpModal);
notificationModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeNotification === "true") closeNotificationModal(false);
});
confirmNotificationBtn.addEventListener("click", () => closeNotificationModal(true));
cancelNotificationBtn.addEventListener("click", () => closeNotificationModal(false));
closeNotificationBtn.addEventListener("click", () => closeNotificationModal(false));
printReceiptBtn.addEventListener("click", () => {
  window.print();
});

document.body.dataset.role = currentRole;
closeMobileSidebar();
closeCustomerCart();
renderAll();
restoreAuthSession();
