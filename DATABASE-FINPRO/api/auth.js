import {
  clearSessionCookie,
  readSession,
  secureCompare,
  setSessionCookie,
} from "../lib/session.js";

function reply(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const session = readSession(req);
      if (!session) return reply(res, 401, { error: "Not signed in." });
      return reply(res, 200, { role: session.role });
    } catch (error) {
      console.error("Session check failed:", error.message);
      return reply(res, 503, { error: "Backend authentication is not configured." });
    }
  }

  if (req.method === "DELETE") {
    clearSessionCookie(req, res);
    return reply(res, 200, { ok: true });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, DELETE");
    return reply(res, 405, { error: "Method not allowed." });
  }

  const { username, password } = req.body || {};
  const candidates = [
    { role: "admin", username: process.env.ADMIN_USERNAME, password: process.env.ADMIN_PASSWORD },
    { role: "customer", username: process.env.CUSTOMER_USERNAME, password: process.env.CUSTOMER_PASSWORD },
  ];

  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return reply(res, 503, { error: "Backend authentication is not configured." });
  }

  const matched = candidates.find((candidate) =>
    candidate.username &&
    candidate.password &&
    secureCompare(username, candidate.username) &&
    secureCompare(password, candidate.password),
  );

  if (!matched) return reply(res, 401, { error: "Username atau password salah." });

  try {
    setSessionCookie(req, res, matched.role);
    return reply(res, 200, { role: matched.role });
  } catch (error) {
    console.error("Login failed:", error.message);
    return reply(res, 503, { error: "Backend authentication is not configured." });
  }
}
