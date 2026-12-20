import bcrypt from "bcryptjs";
import HRUser from "../models/HRUser.js";
import { hashToken, signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/tokens.js";

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: "strict",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
});
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });
const issueSession = async (user, res) => {
  const refreshToken = signRefreshToken(user);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();
  res.cookie("dd_refresh", refreshToken, cookieOptions());
  return { accessToken: signAccessToken(user), user: publicUser(user) };
};

export const login = async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const user = await HRUser.findOne({ email }).select("+passwordHash +refreshTokenHash");
  if (!user || !user.isActive || user.role !== "HR") return res.status(401).json({ message: "Invalid HR email or password." });
  const valid = await bcrypt.compare(req.body.password || "", user.passwordHash);
  if (!valid) return res.status(401).json({ message: "Invalid HR email or password." });
  res.json(await issueSession(user, res));
};

export const refresh = async (req, res) => {
  const token = req.cookies.dd_refresh;
  if (!token) return res.status(401).json({ message: "Refresh session not found." });
  try {
    const payload = verifyRefreshToken(token);
    if (payload.type !== "refresh" || payload.role !== "HR") throw new Error("Invalid refresh token");
    const user = await HRUser.findById(payload.sub).select("+refreshTokenHash");
    if (!user || !user.isActive || user.role !== "HR" || !user.refreshTokenHash || user.refreshTokenHash !== hashToken(token)) {
      throw new Error("Refresh token revoked");
    }
    res.json(await issueSession(user, res));
  } catch {
    res.clearCookie("dd_refresh", { ...cookieOptions(), maxAge: undefined });
    res.status(401).json({ message: "Refresh session expired. Please sign in again." });
  }
};

export const logout = async (req, res) => {
  const token = req.cookies.dd_refresh;
  if (token) {
    try {
      const payload = verifyRefreshToken(token);
      await HRUser.findByIdAndUpdate(payload.sub, { $set: { refreshTokenHash: null } });
    } catch { /* token already expired or invalid */ }
  }
  res.clearCookie("dd_refresh", { ...cookieOptions(), maxAge: undefined });
  res.json({ message: "Signed out successfully." });
};

export const me = async (req, res) => res.json({ user: publicUser(req.user) });
