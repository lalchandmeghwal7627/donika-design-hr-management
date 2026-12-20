import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  code: { type: String, required: true, uppercase: true, trim: true, unique: true },
  name: { type: String, required: true, trim: true, uppercase: true },
  dept: { type: String, required: true, trim: true },
  designation: { type: String, required: true, trim: true },
  salaryMode: { type: String, enum: ["Full Time", "Part Time", "Pcs Rate"], default: "Full Time" },
  dayMode: { type: String, enum: ["FIX_30", "MONTHLY_CALENDAR"], default: "FIX_30" },
  basic: { type: Number, required: true, min: 0 },
  phone: { type: String, default: "" },
  bank: { type: String, default: "" },
  accNo: { type: String, default: "" },
  ifsc: { type: String, default: "", uppercase: true },
  holder: { type: String, default: "" },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
