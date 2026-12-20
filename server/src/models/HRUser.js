import mongoose from "mongoose";

const hrUserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["HR"], default: "HR", immutable: true },
  refreshTokenHash: { type: String, default: null, select: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("HRUser", hrUserSchema);
