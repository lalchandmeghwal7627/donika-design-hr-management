import mongoose from "mongoose";

const voucherSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  employeeCode: { type: String, required: true },
  employeeName: { type: String, required: true },
  month: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
  date: { type: Date, required: true },
  type: { type: String, enum: ["ALLOWANCE", "ADVANCE"], required: true },
  amount: { type: Number, required: true, min: 0.01 },
  note: { type: String, default: "", trim: true }
}, { timestamps: true });

export default mongoose.model("Voucher", voucherSchema);
