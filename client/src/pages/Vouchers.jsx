import React,{useEffect,useState} from "react";
import {Plus,ReceiptText,Trash2} from "lucide-react";
import {Empty,PageHeading,money} from "../components/Layout";
import api from "../lib/api";

export function Vouchers(){
 const [items,setItems]=useState([]),[employees,setEmployees]=useState([]),[error,setError]=useState("");
 const [form,setForm]=useState({month:new Date().toISOString().slice(0,7),employeeId:"",type:"ALLOWANCE",amount:"",date:new Date().toISOString().slice(0,10),note:""});
 const load=()=>Promise.all([api.get("/vouchers"),api.get("/employees")]).then(([v,e])=>{setItems(v.data.vouchers);setEmployees(e.data.employees);});
 useEffect(()=>{load().catch(e=>setError(e.response?.data?.message||"Unable to load vouchers."));},[]);
 const submit=async e=>{e.preventDefault();try{await api.post("/vouchers",{...form,amount:Number(form.amount)});setForm({...form,amount:"",note:""});await load();}catch(e){setError(e.response?.data?.message||"Could not post voucher.");}};
 const remove=async id=>{if(window.confirm("Delete this voucher?")){await api.delete(`/vouchers/${id}`);await load();}};
 return <div className="mx-auto max-w-[1440px]"><PageHeading eyebrow="PAY COMPONENTS" title="Allowance & advance vouchers" subtitle="Post monthly additions and deductions that flow into payroll."/>
 {error&&<div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
 <section className="card p-5 sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700"><ReceiptText size={18}/></div><div><h2 className="font-extrabold">Create voucher</h2><p className="text-xs text-slate-400">Allowance adds to net pay; advance is deducted.</p></div></div>
 <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
 <label><span className="label">Payroll month</span><input className="field" type="month" required value={form.month} onChange={e=>setForm({...form,month:e.target.value})}/></label>
 <label className="xl:col-span-2"><span className="label">Employee</span><select className="field" required value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}><option value="">Select employee</option>{employees.map(x=><option key={x._id} value={x._id}>{x.code} — {x.name}</option>)}</select></label>
 <label><span className="label">Voucher type</span><select className="field" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="ALLOWANCE">Allowance (+)</option><option value="ADVANCE">Advance (−)</option></select></label>
 <label><span className="label">Amount (₹)</span><input className="field" type="number" min="1" required value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
 <label><span className="label">Voucher date</span><input className="field" type="date" required value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
 <label className="sm:col-span-2 xl:col-span-4"><span className="label">Remark / note</span><input className="field" placeholder="e.g. Special allowance" value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/></label>
 <div className="flex items-end justify-end sm:col-span-2 xl:col-span-2"><button className="btn btn-primary w-full"><Plus size={15}/> Post voucher</button></div>
 </form></section>
 <section className="card mt-6 overflow-hidden"><div className="border-b border-slate-100 p-5"><h2 className="font-extrabold">Voucher register</h2><p className="mt-1 text-xs text-slate-400">{items.length} posted entries</p></div>{items.length?<div className="table-wrap"><table><thead><tr><th>Date</th><th>Month</th><th>Employee</th><th>Type</th><th>Amount</th><th>Remark</th><th>Action</th></tr></thead><tbody>{items.map(v=><tr key={v._id}><td>{v.date?.slice(0,10)}</td><td>{v.month}</td><td><div className="font-bold">{v.employee?.name||v.employeeName}</div><div className="text-[10px] text-slate-400">{v.employee?.code||v.employeeCode}</div></td><td><span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${v.type==="ALLOWANCE"?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-700"}`}>{v.type}</span></td><td className="font-extrabold">{money(v.amount)}</td><td>{v.note||"—"}</td><td><button onClick={()=>remove(v._id)} className="btn btn-danger !p-2"><Trash2 size={14}/></button></td></tr>)}</tbody></table></div>:<Empty title="No vouchers posted" hint="Your allowance and advance entries will appear here."/>}</section>
 </div>;
}
