import React from "react";
import { NavLink, useNavigate } from "react-router";
import { Activity, Banknote, Bell, BriefcaseBusiness, ChevronDown, CircleHelp, LayoutDashboard, LogOut, Menu, ReceiptText, ShieldCheck, Users } from "lucide-react";
import { useAuth } from "../App";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/loans", label: "Loans & EMI", icon: Banknote },
  { to: "/vouchers", label: "Vouchers", icon: ReceiptText },
  { to: "/payroll", label: "Payroll", icon: BriefcaseBusiness }
];

export function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const signOut = async () => { await logout(); navigate("/login"); };
  return <div className="min-h-screen bg-[#f5f7fb]">
    <aside className={`no-print fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col bg-[#101a2a] px-4 py-5 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex items-center gap-3 px-2 pb-8">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400 text-[#082c22] font-black tracking-tight">DD</div>
        <div><div className="text-sm font-extrabold text-white">Donika Design</div><div className="mt-0.5 text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">People & Payroll</div></div>
      </div>
      <div className="px-3 pb-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-500">Workspace</div>
      <nav className="space-y-1">{nav.map(({to,label,icon:Icon,end}) =>
        <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)}
          className={({isActive}) => `sidebar-link ${isActive ? "active" : ""}`}>
          <Icon size={17}/><span>{label}</span>
        </NavLink>)}</nav>
      <div className="mt-auto">
        <div className="mb-3 rounded-2xl border border-white/10 bg-white/[.04] p-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200"><ShieldCheck size={15} className="text-emerald-300"/> HR-only workspace</div>
          <p className="mt-1 text-[11px] leading-5 text-slate-500">Protected employee and payroll records.</p>
        </div>
        <button onClick={signOut} className="sidebar-link w-full"><LogOut size={17}/> Sign out</button>
      </div>
    </aside>
    {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"/>}
    <div className="lg:pl-[252px]">
      <header className="no-print sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/85 px-5 backdrop-blur-xl sm:px-8">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu size={20}/></button>
          <div><div className="text-sm font-extrabold text-slate-800">HR workspace</div><div className="text-[11px] text-slate-400">Manage people. Pay with confidence.</div></div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block"><div className="text-xs font-extrabold text-slate-700">{user?.name || "HR Administrator"}</div><div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Human Resources</div></div>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-sm font-black text-emerald-700">{(user?.name || "HR").slice(0,1).toUpperCase()}</div>
        </div>
      </header>
      <main className="page-grid min-h-[calc(100vh-76px)] px-4 py-7 sm:px-7 lg:px-9">{children}</main>
      <footer className="border-t border-slate-200 bg-white px-8 py-4 text-center text-[11px] text-slate-400 lg:ml-0">© {new Date().getFullYear()} Donika Design · Confidential HR workspace</footer>
    </div>
  </div>;
}

export function PageHeading({ eyebrow="MANAGEMENT", title, subtitle, action }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div><div className="mb-2 text-[10px] font-black tracking-[.2em] text-emerald-700">{eyebrow}</div><h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-[30px]">{title}</h1><p className="mt-1.5 text-sm text-slate-500">{subtitle}</p></div>
    {action}
  </div>;
}
export function StatCard({label,value,detail,icon:Icon,tone="green"}) {
  const tones = {green:"bg-emerald-50 text-emerald-700",blue:"bg-blue-50 text-blue-700",amber:"bg-amber-50 text-amber-700",violet:"bg-violet-50 text-violet-700"};
  return <div className="card p-5"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-500">{label}</span><span className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}><Icon size={18}/></span></div><div className="mt-4 text-2xl font-black tracking-tight text-slate-900">{value}</div><div className="mt-1 text-[11px] text-slate-400">{detail}</div></div>;
}
export function Empty({title="Nothing here yet",hint="Add a record to get started."}) {
  return <div className="px-6 py-14 text-center"><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><Activity size={20}/></div><div className="text-sm font-bold text-slate-700">{title}</div><p className="mt-1 text-xs text-slate-400">{hint}</p></div>;
}
export function money(value) { return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0); }
