import jwt from "jsonwebtoken";
import crypto from "node:crypto";

export const signAccessToken = (user) => jwt.sign(
  { sub: user._id.toString(), role: user.role, type: "access" },
  process.env.ACCESS_TOKEN_SECRET,
  { expiresIn: process.env.ACCESS_TOKEN_TTL || "15m" }
);

export const signRefreshToken = (user) => jwt.sign(
  { sub: user._id.toString(), role: user.role, type: "refresh", nonce: crypto.randomUUID() },
  process.env.REFRESH_TOKEN_SECRET,
  { expiresIn: process.env.REFRESH_TOKEN_TTL || "7d" }
);

export const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");
export const verifyAccessToken = (token) => jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
