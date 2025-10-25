import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export function signAccessToken(payload) {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '7d',
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}

export function signResetToken(payload) {
  return jwt.sign(payload, process.env.JWT_RESET_SECRET, {
    expiresIn: process.env.JWT_RESET_EXPIRES || '1h',
  });
}

export function verifyResetToken(token) {
  return jwt.verify(token, process.env.JWT_RESET_SECRET);
}
