import mongoose from "mongoose";

const payrollMonthSchema = new mongoose.Schema({
  month: { type: String, required: true, unique: true, match: /^\d{4}-\d{2}$/ },
  locked: { type: Boolean, default: false },
  rows: { type: Map, of: new mongoose.Schema({
    presentDays: { type: Number, min: 0, default: null },
    remark: { type: String, default: "" }
  }, { _id: false }), default: {} }
}, { timestamps: true });

export default mongoose.model("PayrollMonth", payrollMonthSchema);
