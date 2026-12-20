import { Router } from "express";
import { requireHR } from "../middleware/auth.js";
import {
  createEmployee,updateEmployee,deleteEmployee,listEmployees,
  createLoan,updateEmi,deleteLoan,listLoans,
  createVoucher,deleteVoucher,listVouchers,
  getPayroll,updatePayrollRow,setPayrollLock,dashboard
} from "../controllers/hrController.js";

const router=Router();
router.use(requireHR);
router.get("/dashboard",dashboard);
router.get("/employees",listEmployees);
router.post("/employees",createEmployee);
router.patch("/employees/:id",updateEmployee);
router.delete("/employees/:id",deleteEmployee);
router.get("/loans",listLoans);
router.post("/loans",createLoan);
router.patch("/loans/:loanId/emi/:emiId",updateEmi);
router.delete("/loans/:loanId",deleteLoan);
router.get("/vouchers",listVouchers);
router.post("/vouchers",createVoucher);
router.delete("/vouchers/:id",deleteVoucher);
router.get("/payroll/:month",getPayroll);
router.patch("/payroll/:month/lock",setPayrollLock);
router.patch("/payroll/:month/:employeeId",updatePayrollRow);
export default router;
