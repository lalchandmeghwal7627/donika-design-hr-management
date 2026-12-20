import mongoose from "mongoose";

const emiSchema = new mongoose.Schema({
  month: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
  amount: { type: Number, required: true, min: 0 },
  paid: { type: Boolean, default: false }
}, { timestamps: true });

const loanSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  employeeCode: { type: String, required: true },
  employeeName: { type: String, required: true },
  dept: { type: String, required: true },
  issueDate: { type: Date, required: true },
  amount: { type: Number, required: true, min: 1 },
  totalEmi: { type: Number, required: true, min: 1, max: 120 },
  schedule: [emiSchema]
}, { timestamps: true });

export default mongoose.model("Loan", loanSchema);
