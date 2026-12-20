import React, { useState } from "react";
import { ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../App";

export function Login() {
  const { login } = useAuth();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [show,setShow] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try { await login(email.trim().toLowerCase(),password); }
    catch (err) { setError(err.response?.data?.message || "Login failed. Check your HR credentials."); }
    finally { setBusy(false); }
  };
  return <div className="min-h-screen bg-[#0d1726] text-white">
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden px-12 py-10 lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"/>
        <div className="absolute bottom-0 right-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-3xl"/>
        <div className="relative flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400 font-black text-[#062b20]">DD</div><div><div className="font-extrabold">Donika Design</div><div className="text-[10px] font-bold uppercase tracking-[.2em] text-emerald-300">People & Payroll</div></div></div>
        <div className="relative max-w-xl pb-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[11px] font-bold text-emerald-200"><Sparkles size={13}/> HR OPERATIONS, REIMAGINED</div>
          <h1 className="text-5xl font-black leading-[1.12] tracking-tight xl:text-6xl">People first.<br/><span className="text-emerald-300">Payroll precise.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">A secure command center for employee records, loans, allowances and monthly payroll — all in one place.</p>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[["01","Employee data"],["02","Loan & EMI"],["03","Payroll control"]].map(([n,t])=><div key={n} className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><div className="text-xs font-black text-emerald-300">{n}</div><div className="mt-2 text-[11px] font-semibold text-slate-300">{t}</div></div>)}
          </div>
        </div>
        <div className="relative text-[11px] text-slate-500">© {new Date().getFullYear()} Donika Design · Internal access only</div>
      </section>
      <section className="flex items-center justify-center bg-[#f5f7fb] px-5 py-12 text-slate-900">
        <div className="w-full max-w-[430px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden"><div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-600 font-black text-white">DD</div><div><div className="font-extrabold">Donika Design</div><div className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">HR Portal</div></div></div>
          <div className="card p-7 shadow-[0_24px_80px_rgba(15,23,42,.09)] sm:p-9">
            <div className="mb-7"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Fingerprint size={23}/></div><div className="text-[10px] font-black tracking-[.2em] text-emerald-700">SECURE SIGN IN</div><h2 className="mt-2 text-2xl font-black tracking-tight">Welcome back</h2><p className="mt-1 text-sm text-slate-500">Sign in with your authorized HR account.</p></div>
            <form onSubmit={submit} className="space-y-5">
              <div><label className="label">Work email</label><div className="relative"><Mail size={17} className="absolute left-3.5 top-3.5 text-slate-400"/><input className="field pl-10" type="email" autoComplete="username" placeholder="hr@donikadesign.com" required value={email} onChange={e=>setEmail(e.target.value)}/></div></div>
              <div><label className="label">Password</label><div className="relative"><LockKeyhole size={17} className="absolute left-3.5 top-3.5 text-slate-400"/><input className="field pl-10 pr-11" type={show?"text":"password"} autoComplete="current-password" placeholder="Enter your password" required value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-3 rounded-lg p-1 text-slate-400">{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></div>
              {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">{error}</div>}
              <button disabled={busy} className="btn btn-primary w-full py-3.5 disabled:opacity-60">{busy?"Verifying…":"Sign in to HR portal"} <ArrowRight size={16}/></button>
            </form>
            <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-700"/><p className="text-[11px] leading-5 text-slate-500">Access is restricted to HR accounts created by the system administrator. Public registration is disabled.</p></div>
          </div>
          <p className="mt-6 text-center text-[11px] text-slate-400">Protected workspace · Authorized personnel only</p>
        </div>
      </section>
    </div>
  </div>;
}
