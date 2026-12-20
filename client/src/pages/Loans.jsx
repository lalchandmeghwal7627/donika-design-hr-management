import React, { useEffect, useState } from "react";
import { Banknote, CalendarClock, CheckCircle2, Plus, RefreshCw } from "lucide-react";
import { Empty, PageHeading, money } from "../components/Layout";
import api from "../lib/api";

export function Loans(){
 const [loans,setLoans]=useState([]),[employees,setEmployees]=useState([]),[error,setError]=useState("");
 const [form,setForm]=useState({employeeId:"",issueDate:new Date().toISOString().slice(0,10),amount:"",totalEmi:4,startMonth:new Date().toISOString().slice(0,7)});
 const load=()=>Promise.all([api.get("/loans"),api.get("/employees")]).then(([l,e])=>{setLoans(l.data.loans);setEmployees(e.data.employees);});
 useEffect(()=>{load().catch(e=>setError(e.response?.data?.message||"Unable to load loans."));},[]);
 const submit=async e=>{e.preventDefault();setError("");try{await api.post("/loans",{...form,amount:Number(form.amount),totalEmi:Number(form.totalEmi)});setForm({...form,amount:""});await load();}catch(e){setError(e.response?.data?.message||"Could not create loan.");}};
 const update=async(loan,emi,patch)=>{try{await api.patch(`/loans/${loan._id}/emi/${emi._id}`,patch);await load();}catch(e){setError(e.response?.data?.message||"Could not update EMI.");}};
 const remove=async id=>{if(window.confirm("Delete this loan and its EMI schedule?")){await api.delete(`/loans/${id}`);await load();}};
 const preview=Number(form.amount||0)/Math.max(1,Number(form.totalEmi)||1);
 return <div className="mx-auto max-w-[1440px]"><PageHeading eyebrow="FINANCIAL OPERATIONS" title="Loans & EMI schedule" subtitle="Issue employee loans and track monthly deductions."/>
 {error&&<div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
 <section className="card p-5 sm:p-6"><div className="mb-5 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700"><Banknote size={19}/></div><div><h2 className="font-extrabold">Issue a new loan</h2><p className="text-xs text-slate-400">An equal monthly EMI schedule will be generated.</p></div></div>
 <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
 <label className="xl:col-span-2"><span className="label">Employee</span><select className="field" required value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}><option value="">Select employee</option>{employees.map(x=><option key={x._id} value={x._id}>{x.code} — {x.name}</option>)}</select></label>
 <label><span className="label">Issue date</span><input className="field" type="date" required value={form.issueDate} onChange={e=>setForm({...form,issueDate:e.target.value})}/></label>
 <label><span className="label">Loan amount (₹)</span><input className="field" type="number" min="1" required value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label>
 <label><span className="label">EMI months</span><input className="field" type="number" min="1" max="120" required value={form.totalEmi} onChange={e=>setForm({...form,totalEmi:e.target.value})}/></label>
 <label><span className="label">First deduction month</span><input className="field" type="month" required value={form.startMonth} onChange={e=>setForm({...form,startMonth:e.target.value})}/></label>
 <div className="flex items-end justify-between gap-3 border-t border-slate-100 pt-4 sm:col-span-2 xl:col-span-6"><div><div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Estimated monthly EMI</div><div className="mt-1 text-xl font-black text-emerald-700">{money(preview)}</div></div><button className="btn btn-primary"><Plus size={15}/> Generate EMI schedule</button></div>
 </form></section>
 <div className="mt-6 space-y-4">{loans.length?loans.map(l=><section className="card p-5" key={l._id}><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-sm font-extrabold text-slate-900">{l.employee?.code||l.employeeCode} · {l.employee?.name||l.employeeName}</div><div className="mt-1 text-xs text-slate-400">Issued {l.issueDate?.slice(0,10)} · Principal {money(l.amount)} · {l.schedule.length} instalments</div></div><button className="btn btn-danger" onClick={()=>remove(l._id)}>Delete loan</button></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{l.schedule.map(s=><div key={s._id} className={`rounded-2xl border p-3 ${s.paid?"border-emerald-200 bg-emerald-50/70":"border-amber-200 bg-amber-50/50"}`}><div className="flex items-center justify-between"><div className="text-xs font-extrabold">{s.month}</div><button onClick={()=>update(l,s,{paid:!s.paid})} className={`rounded-full px-2 py-1 text-[9px] font-black ${s.paid?"bg-emerald-700 text-white":"bg-amber-500 text-white"}`}>{s.paid?"PAID":"PENDING"}</button></div><div className="mt-2 text-lg font-black">{money(s.amount)}</div><div className="mt-2 grid grid-cols-[1fr_1fr_auto] gap-2"><input aria-label="EMI month" className="field min-w-0 bg-white py-1.5 text-xs" type="month" defaultValue={s.month} id={`month-${s._id}`}/><input aria-label="EMI amount" className="field min-w-0 bg-white py-1.5 text-xs" type="number" min="0" defaultValue={s.amount} id={`emi-${s._id}`}/><button className="btn btn-dark !px-3 !py-1.5" onClick={()=>update(l,s,{month:document.getElementById(`month-${s._id}`).value,amount:Number(document.getElementById(`emi-${s._id}`).value)})}>Save</button></div></div>)}</div></section>):<div className="card"><Empty title="No loans issued" hint="Create a loan above to generate its EMI schedule."/></div>}</div>
 </div>;
}
