import HRUser from "../models/HRUser.js";
import { verifyAccessToken } from "../utils/tokens.js";

export const requireHR = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Authentication required." });
    const payload = verifyAccessToken(token);
    if (payload.type !== "access" || payload.role !== "HR") return res.status(403).json({ message: "HR access only." });
    const user = await HRUser.findById(payload.sub);
    if (!user || !user.isActive || user.role !== "HR") return res.status(403).json({ message: "HR account is inactive or unavailable." });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please sign in again." });
  }
};
