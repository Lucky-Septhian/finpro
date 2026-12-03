import { createServer as createHttpServer } from "node:http";
import { loadEnv, createServer as createViteServer } from "vite";
import adminPayments from "./api/admin/payments.js";
import adminReports from "./api/admin/reports.js";
import adminShipments from "./api/admin/shipments.js";
import adminStock from "./api/admin/stock.js";
import auth from "./api/auth.js";
import checkout from "./api/customer/checkout.js";
import customerPayments from "./api/customer/payments.js";
import health from "./api/health.js";
import medicines from "./api/medicines.js";
import profile from "./api/profile.js";

const apiRoutes = new Map([
  ["/api/admin/payments", adminPayments],
  ["/api/admin/reports", adminReports],
  ["/api/admin/shipments", adminShipments],
  ["/api/admin/stock", adminStock],
  ["/api/auth", auth],
  ["/api/customer/checkout", checkout],
  ["/api/customer/payments", customerPayments],
  ["/api/health", health],
  ["/api/medicines", medicines],
  ["/api/profile", profile],
]);

for (const [key, value] of Object.entries(loadEnv("development", process.cwd(), ""))) {
  if (process.env[key] === undefined) process.env[key] = value;
}
if (process.env.NODE_ENV === undefined) process.env.NODE_ENV = "development";

const server = createHttpServer();
const vite = await createViteServer({
  appType: "spa",
  server: {
    middlewareMode: true,
    hmr: { server },
  },
});

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req) {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "DELETE") return {};

  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 1024 * 1024) throw new Error("Request body exceeds 1 MB.");
    chunks.push(chunk);
  }

  if (!length) return {};
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("application/json")) {
    throw new Error("Request body must be JSON.");
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new Error("Request body contains invalid JSON.");
  }
}

async function handleApi(req, res, pathname, searchParams) {
  const handler = apiRoutes.get(pathname);
  if (!handler) return sendJson(res, 404, { error: "API route not found." });

  req.query = Object.fromEntries(searchParams.entries());
  res.status = (status) => {
    res.statusCode = status;
    return res;
  };
  res.json = (body) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(body));
    return res;
  };

  try {
    req.body = await readJsonBody(req);
  } catch (error) {
    return sendJson(res, 400, { error: error.message });
  }

  try {
    await handler(req, res);
    if (!res.writableEnded) sendJson(res, 204, {});
  } catch (error) {
    console.error("Local API handler failed:", error);
    if (!res.headersSent) sendJson(res, 500, { error: "Local API request failed." });
    else res.end();
  }
}

server.on("request", (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  if (url.pathname.startsWith("/api/")) {
    void handleApi(req, res, url.pathname, url.searchParams);
    return;
  }
  vite.middlewares(req, res);
});

const preferredPort = Number(process.env.PORT) || 5173;
let port = preferredPort;
while (true) {
  try {
    await new Promise((resolve, reject) => {
      const onError = (error) => {
        server.removeListener("listening", onListening);
        reject(error);
      };
      const onListening = () => {
        server.removeListener("error", onError);
        resolve();
      };
      server.once("error", onError);
      server.once("listening", onListening);
      server.listen(port, "127.0.0.1");
    });
    break;
  } catch (error) {
    if (error.code !== "EADDRINUSE" || port >= preferredPort + 10) throw error;
    port += 1;
  }
}

console.log(`Smart Medicine local server: http://127.0.0.1:${port}`);

async function shutdown() {
  await vite.close();
  server.close(() => process.exit(0));
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
