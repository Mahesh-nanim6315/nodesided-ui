import cookieParser from "cookie-parser";
import { verifyAccessToken } from "../utils/jwt.js";
import db from "../db.js";

// Middleware to parse cookies
export function cookieParserMiddleware() {
  return cookieParser();
}

// Middleware to protect private routes
export async function requireAuth(req, res, next) {
  const cookieName = process.env.COOKIE_NAME || "token";
  const token = req.cookies?.[cookieName];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;

    // Check DB session validity
    const session = await db("sessions")
      .where({ token })
      .andWhere("expires_at", ">", new Date())
      .first();

    if (!session) {
      return res.status(401).json({ error: "Session expired or invalid" });
    }

    next(); // ✅ Allow access
  } catch (err) {
    console.error("Auth error:", err);
    return res.status(401).json({ message: "Invalid token" });
  }
}
