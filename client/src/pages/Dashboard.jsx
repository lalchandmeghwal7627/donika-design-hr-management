import React, { useEffect, useState } from "react";
import { ArrowUpRight, Banknote, BriefcaseBusiness, CalendarDays, CircleDollarSign, Clock3, ReceiptText, Users } from "lucide-react";
import { Link } from "react-router";
import { PageHeading, StatCard, money, Empty } from "../components/Layout";
import api from "../lib/api";

export function Dashboard() {
  const [data,setData] = useState(null);
  const [error,setError] = useState("");
  useEffect(()=>{ api.get("/dashboard").then(r=>setData(r.data)).catch(e=>setError(e.response?.data?.message||"Unable to load dashboard.")); },[]);
  const month = new Date().toISOString().slice(0,7);
  return <div className="mx-auto max-w-[1440px]">
    <PageHeading eyebrow="WORKSPACE OVERVIEW" title="Good morning, HR team." subtitle="Here’s the latest snapshot of your people and payroll operations." action={<div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600"><CalendarDays size={15} className="text-emerald-700"/>{new Date().toLocaleDateString("en-IN",{month:"long",year:"numeric"})}</div>}/>
    {error && <div className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total employees" value={data?.employees ?? "—"} detail="Employee master records" icon={Users}/>
      <StatCard label="Outstanding loan balance" value={data?money(data.loanBalance):"—"} detail="Unpaid scheduled EMIs" icon={Banknote} tone="amber"/>
      <StatCard label="Monthly gross payroll" value={data?money(data.gross):"—"} detail="Selected current month" icon={CircleDollarSign} tone="blue"/>
      <StatCard label="Estimated net payroll" value={data?money(data.net):"—"} detail="After deductions & allowances" icon={BriefcaseBusiness} tone="violet"/>
    </div>
    <div className="mt-6 grid gap-5 xl:grid-cols-[1.45fr_.8fr]">
      <section className="card p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-extrabold text-slate-900">Quick actions</h2><p className="mt-1 text-xs text-slate-500">Jump straight into your daily HR tasks.</p></div><span className="rounded-xl bg-emerald-50 p-2 text-emerald-700"><ArrowUpRight size={17}/></span></div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["/employees","Add employee","Create or update an employee record",Users],
            ["/loans","Issue a loan","Build an automatic EMI schedule",Banknote],
            ["/vouchers","Post a voucher","Add allowance or salary advance",ReceiptText],
            ["/payroll","Open salary sheet","Review, lock and export payroll",BriefcaseBusiness]
          ].map(([to,title,desc,Icon])=><Link key={to} to={to} className="group rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-emerald-200 hover:bg-emerald-50/50"><div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm"><Icon size={17}/></div><div className="flex items-center justify-between"><div className="text-sm font-extrabold text-slate-800">{title}</div><ArrowUpRight size={15} className="text-slate-300 group-hover:text-emerald-700"/></div><div className="mt-1 text-[11px] text-slate-500">{desc}</div></Link>)}
        </div>
      </section>
      <section className="card p-5 sm:p-6"><div className="flex items-center gap-2"><Clock3 size={17} className="text-emerald-700"/><h2 className="font-extrabold text-slate-900">Payroll checklist</h2></div><p className="mt-1 text-xs text-slate-500">A simple month-end workflow.</p>
        <div className="mt-5 space-y-4">{["Review employee master data","Confirm loan EMI deductions","Post allowances and advances","Verify attendance and net pay","Lock payroll and export CSV"].map((t,i)=><div key={t} className="flex items-center gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-50 text-[11px] font-black text-emerald-700">{String(i+1).padStart(2,"0")}</span><span className="text-xs font-semibold text-slate-600">{t}</span></div>)}</div>
        <div className="mt-6 rounded-xl bg-[#101a2a] p-4 text-white"><div className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Security status</div><div className="mt-1 text-sm font-extrabold">HR access verified</div><p className="mt-1 text-[11px] leading-5 text-slate-400">Your workspace is protected by role-based authentication.</p></div>
      </section>
    </div>
  </div>;
}
