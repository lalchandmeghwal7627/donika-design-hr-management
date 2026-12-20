import { z } from "zod";
import Employee from "../models/Employee.js";
import Loan from "../models/Loan.js";
import Voucher from "../models/Voucher.js";
import PayrollMonth from "../models/PayrollMonth.js";

const employeeSchema = z.object({
  code:z.string().trim().min(2).max(30), name:z.string().trim().min(2).max(120),
  dept:z.string().trim().min(1).max(80), designation:z.string().trim().min(1).max(80),
  salaryMode:z.enum(["Full Time","Part Time","Pcs Rate"]).default("Full Time"),
  dayMode:z.enum(["FIX_30","MONTHLY_CALENDAR"]).default("FIX_30"),
  basic:z.coerce.number().min(0), phone:z.string().optional().default(""),
  bank:z.string().optional().default(""), accNo:z.string().optional().default(""),
  ifsc:z.string().optional().default(""), holder:z.string().optional().default("")
});
const voucherSchema = z.object({
  employeeId:z.string().min(1), month:z.string().regex(/^\d{4}-\d{2}$/),
  date:z.string().min(8), type:z.enum(["ALLOWANCE","ADVANCE"]),
  amount:z.coerce.number().positive(), note:z.string().optional().default("")
});
const round = (n) => Math.round(n);
const monthDays = (month) => { const [y,m]=month.split("-").map(Number); return new Date(y,m,0).getDate(); };
const addMonths = (month, offset) => { const [y,m]=month.split("-").map(Number); const d=new Date(y,m-1+offset,1); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`; };

export const listEmployees = async (req,res) => {
  const employees = await Employee.find({isActive:true}).sort({createdAt:-1}).lean();
  res.json({employees});
};
export const createEmployee = async (req,res) => {
  const parsed=employeeSchema.safeParse(req.body);
  if(!parsed.success)return res.status(400).json({message:parsed.error.issues.map(x=>x.message).join(", ")});
  const employee=await Employee.create(parsed.data);
  res.status(201).json({employee});
};
export const updateEmployee = async (req,res) => {
  const parsed=employeeSchema.partial().safeParse(req.body);
  if(!parsed.success)return res.status(400).json({message:parsed.error.issues.map(x=>x.message).join(", ")});
  const employee=await Employee.findByIdAndUpdate(req.params.id,parsed.data,{new:true,runValidators:true});
  if(!employee)return res.status(404).json({message:"Employee not found."});
  res.json({employee});
};
export const deleteEmployee = async (req,res) => {
  const employee=await Employee.findByIdAndDelete(req.params.id);
  if(!employee)return res.status(404).json({message:"Employee not found."});
  res.json({message:"Employee deleted."});
};

export const listLoans = async (req,res) => {
  const loans=await Loan.find().populate("employee","code name").sort({createdAt:-1}).lean();
  res.json({loans});
};
export const createLoan = async (req,res) => {
  const loanInput = z.object({
    employeeId: z.string().min(1),
    issueDate: z.string().min(8),
    amount: z.coerce.number().positive(),
    totalEmi: z.coerce.number().int().min(1).max(120),
    startMonth: z.string().regex(/^\d{4}-\d{2}$/)
  }).safeParse(req.body);
  if (!loanInput.success) return res.status(400).json({ message: loanInput.error.issues.map(x => x.message).join(", ") });
  const {employeeId,issueDate,amount,totalEmi,startMonth}=loanInput.data;
  const employee=await Employee.findById(employeeId);
  if(!employee)return res.status(404).json({message:"Employee not found."});
  const count=Math.max(1,Math.min(120,Number(totalEmi)));
  const base=Math.round((Number(amount)/count)*100)/100;
  let remaining=Number(amount);
  const schedule=Array.from({length:count},(_,i)=>{
    const installment=i===count-1?Math.round(remaining*100)/100:base;
    remaining-=installment;
    return {month:addMonths(startMonth,i),amount:installment,paid:false};
  });
  const loan=await Loan.create({employee:employee._id,employeeCode:employee.code,employeeName:employee.name,dept:employee.dept,issueDate,amount,totalEmi:count,schedule});
  res.status(201).json({loan});
};
export const updateEmi = async (req,res) => {
  const loan=await Loan.findById(req.params.loanId);
  if(!loan)return res.status(404).json({message:"Loan not found."});
  const emi=loan.schedule.id(req.params.emiId);
  if(!emi)return res.status(404).json({message:"EMI not found."});
  if (req.body.amount !== undefined) {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount < 0) return res.status(400).json({ message: "EMI amount must be zero or greater." });
    emi.amount = amount;
  }
  if (req.body.month !== undefined) {
    if (!/^\d{4}-\d{2}$/.test(req.body.month)) return res.status(400).json({ message: "EMI month must be YYYY-MM." });
    emi.month = req.body.month;
  }
  if(req.body.paid!==undefined)emi.paid=Boolean(req.body.paid);
  await loan.save();
  res.json({loan});
};
export const deleteLoan = async (req,res) => {
  const loan=await Loan.findByIdAndDelete(req.params.loanId);
  if(!loan)return res.status(404).json({message:"Loan not found."});
  res.json({message:"Loan deleted."});
};

export const listVouchers = async (req,res) => {
  const vouchers=await Voucher.find().populate("employee","code name").sort({date:-1}).lean();
  res.json({vouchers});
};
export const createVoucher = async (req,res) => {
  const parsed=voucherSchema.safeParse(req.body);
  if(!parsed.success)return res.status(400).json({message:parsed.error.issues.map(x=>x.message).join(", ")});
  const {employeeId,...data}=parsed.data;
  const employee=await Employee.findById(employeeId);
  if(!employee)return res.status(404).json({message:"Employee not found."});
  const voucher=await Voucher.create({employee:employee._id,employeeCode:employee.code,employeeName:employee.name,...data});
  res.status(201).json({voucher});
};
export const deleteVoucher = async (req,res) => {
  const voucher=await Voucher.findByIdAndDelete(req.params.id);
  if(!voucher)return res.status(404).json({message:"Voucher not found."});
  res.json({message:"Voucher deleted."});
};

const payrollRow = (emp,month,stored,loans,vouchers) => {
  const calDays=monthDays(month);
  const defaultDays=emp.dayMode==="MONTHLY_CALENDAR"?calDays:30;
  const presentDays=stored?.presentDays ?? defaultDays;
  let gross=emp.salaryMode==="Pcs Rate"?emp.basic*presentDays:
    emp.dayMode==="MONTHLY_CALENDAR"&&calDays>=31?(emp.basic/31)*presentDays:(emp.basic/30)*presentDays;
  gross=round(gross);
  const loanDed=loans.filter(l=>l.employee.toString()===emp._id.toString()).flatMap(l=>l.schedule).filter(s=>s.month===month&&!s.paid).reduce((a,s)=>a+s.amount,0);
  const own=vouchers.filter(v=>v.employee.toString()===emp._id.toString()&&v.month===month);
  const advanceAmt=own.filter(v=>v.type==="ADVANCE").reduce((a,v)=>a+v.amount,0);
  const allowanceAmt=own.filter(v=>v.type==="ALLOWANCE").reduce((a,v)=>a+v.amount,0);
  return {employeeId:emp._id.toString(),code:emp.code,name:emp.name,dept:emp.dept,basic:emp.basic,presentDays,gross,loanDed,advanceAmt,allowanceAmt,net:round(gross+allowanceAmt-loanDed-advanceAmt),remark:stored?.remark||""};
};
export const getPayroll = async (req,res) => {
  const month=req.params.month;
  if(!/^\d{4}-\d{2}$/.test(month))return res.status(400).json({message:"Month must be YYYY-MM."});
  const [employees,loans,vouchers,record]=await Promise.all([Employee.find({isActive:true}).lean(),Loan.find().lean(),Voucher.find({month}).lean(),PayrollMonth.findOne({month}).lean()]);
  const stored=record?.rows||{};
  const rows=employees.map(emp=>payrollRow(emp,month,stored[emp._id.toString()],loans,vouchers));
  const totals=rows.reduce((t,r)=>({basic:t.basic+r.basic,gross:t.gross+r.gross,loan:t.loan+r.loanDed,advance:t.advance+r.advanceAmt,allowance:t.allowance+r.allowanceAmt,net:t.net+r.net}),{basic:0,gross:0,loan:0,advance:0,allowance:0,net:0});
  res.json({month,locked:record?.locked||false,rows,totals});
};
export const updatePayrollRow = async (req,res) => {
  const {month,employeeId}=req.params;
  if(!/^\d{4}-\d{2}$/.test(month))return res.status(400).json({message:"Month must be YYYY-MM."});
  const employee = await Employee.findById(employeeId).select("_id");
  if (!employee) return res.status(404).json({ message: "Employee not found." });
  const current = await PayrollMonth.findOne({ month });
  if (current?.locked) return res.status(423).json({ message: "Payroll is locked for this month." });
  const existing = current?.rows?.get(employeeId) || {};
  const patch = { ...existing };
  if (req.body.presentDays !== undefined) {
    const n = Number(req.body.presentDays);
    if (!Number.isFinite(n) || n < 0 || n > 31) return res.status(400).json({ message: "Present days must be between 0 and 31." });
    patch.presentDays = n;
  }
  if (req.body.remark !== undefined) patch.remark = String(req.body.remark).slice(0, 300);
  await PayrollMonth.findOneAndUpdate({ month }, { $set: { [`rows.${employeeId}`]: patch } }, { new: true, upsert: true, setDefaultsOnInsert: true });
  res.json({ message: "Payroll row updated." });
};
export const setPayrollLock = async (req,res) => {
  const month=req.params.month;
  if(!/^\d{4}-\d{2}$/.test(month))return res.status(400).json({message:"Month must be YYYY-MM."});
  const record=await PayrollMonth.findOneAndUpdate({month},{$set:{locked:Boolean(req.body.locked)}},{new:true,upsert:true,setDefaultsOnInsert:true});
  res.json({month,locked:record.locked});
};

export const dashboard = async (req,res) => {
  const month=new Date().toISOString().slice(0,7);
  const [employees,loans,vouchers,record]=await Promise.all([Employee.find({isActive:true}).lean(),Loan.find().lean(),Voucher.find({month}).lean(),PayrollMonth.findOne({month}).lean()]);
  const loanBalance=loans.flatMap(l=>l.schedule).filter(s=>!s.paid).reduce((a,s)=>a+s.amount,0);
  const rows=employees.map(emp=>payrollRow(emp,month,record?.rows?.[emp._id.toString()],loans,vouchers));
  res.json({employees:employees.length,loanBalance,gross:rows.reduce((a,r)=>a+r.gross,0),net:rows.reduce((a,r)=>a+r.net,0)});
};
