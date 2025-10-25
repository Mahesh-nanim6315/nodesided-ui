import bcrypt from 'bcrypt';
import db from '../db.js';
import {
  signAccessToken,
  signResetToken,
  verifyResetToken,
} from '../utils/jwt.js';
import dotenv from 'dotenv';
dotenv.config();
import crypto from "crypto";
import { sendEmail } from "../utils/sendEmail.js";

const COOKIE_NAME = process.env.COOKIE_NAME || 'token';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000'; 

export async function signup(req, res) {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    if (!firstName || !lastName || !email || !password || !role) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const existing = await db('users').where({ email }).first();
    if (existing) return res.status(409).json({ message: 'Email exists' });

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const [user] = await db('users')
      .insert({
        first_name: firstName,
        last_name: lastName,
        email,
        password_hash,
        role
      })
      .returning(['id', 'first_name', 'last_name', 'email']);

    const token = signAccessToken({ id: user.id, email: user.email, role: user.role });

    // set cookie
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    });

    if (role === "Admin" && req.body.adminCode !== process.env.ADMIN_CODE) {
    return res.status(403).json({ message: "Invalid admin code" });
}


    return res.status(201).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function signin(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing' });

    const user = await db('users').where({ email }).first();
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    // Generate JWT token
    const token = signAccessToken({ id: user.id, email: user.email, role: user.role });

    // Store session in DB &&  Calculate expiry
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); 

      await db("sessions").insert({
      user_id: user.id,
      token,
      expires_at: expiresAt,
    });

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    // return basic user info
    return res.json({
       message: "Login successful",
      user: { id: user.id, firstName: user.first_name, lastName: user.last_name, email: user.email, role: user.role, },
    });


  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}


export async function logout(req, res) {
  try {
    const token = req.cookies?.[process.env.COOKIE_NAME || "token"];
    console.log("Token from cookie:", token); // check if token exists
    if (!token) {
      return res.status(400).json({ message: "No active session" });
    }

    // Delete the session from DB
    const deleted = await db("sessions").where({ token }).del();
    console.log("Deleted count:", deleted); // check if deletion actually happens

    // Clear cookie once
    res.clearCookie(process.env.COOKIE_NAME || "token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.COOKIE_SECURE === "true",
    });

    return res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}


export async function isAuth(req, res) {
  // auth middleware populates req.user
  if (!req.user) return res.status(401).json({ authenticated: false });
  // you can fetch fresh user if needed
  const user = await db('users').where({ id: req.user.id }).first();
  if (!user) return res.status(401).json({ authenticated: false });
  return res.json({
    authenticated: true,
    user: { id: user.id, firstName: user.first_name, lastName: user.last_name, email: user.email, role: user.role, },
  });
}


export async function forgotPassword(req, res) {
  const { email } = req.body;
  const user = await db("users").where({ email }).first();
  if (!user) return res.status(404).json({ message: "Email not found" });

  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  await db("reset_tokens").insert({
    user_id: user.id,
    token,
    expires_at: expires,
  });

  const resetLink = `http://localhost:3000/reset-password/${token}`;

  try {
  await sendEmail(user.email, resetLink);
} catch (err) {
  console.error("Email send failed:", err);
  return res.status(500).json({ message: "Failed to send reset email" });
}


  res.json({ message: "Reset link sent to your email." });
}


export async function resetPassword(req, res) {
  const { token, password } = req.body;

  if (!token || typeof token !== "string" || token.length !== 64) {
  return res.status(400).json({ message: "Invalid token format" });
}

  const resetKey = await db("reset_tokens").where({ token }).first();

  if (!resetKey || new Date(resetKey.expires_at) < new Date()) {
    return res.status(400).json({ message: "Token is invalid or expired" });
  }

  const hashed = await bcrypt.hash(password, 10);
  await db("users").where({ id: resetKey.user_id }).update({ password_hash: hashed });
  await db("reset_tokens").where({ token }).del();

  res.json({ message: "Password has been reset successfully" });
}



