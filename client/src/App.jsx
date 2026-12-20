import React, { createContext, useContext, useEffect, useState } from "react";
import { createBrowserRouter, Navigate, Outlet, useNavigate } from "react-router";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Employees } from "./pages/Employees";
import { Loans } from "./pages/Loans";
import { Vouchers } from "./pages/Vouchers";
import { Payroll } from "./pages/Payroll";
import api, { setAccessToken } from "./lib/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState(null);

  const acceptSession = (data) => {
    setAccessToken(data.accessToken);
    setToken(data.accessToken);
    setUser(data.user);
  };

  useEffect(() => {
    let alive = true;
    api.post("/auth/refresh")
      .then(({ data }) => { if (alive) acceptSession(data); })
      .catch(() => { if (alive) { setAccessToken(null); setUser(null); } })
      .finally(() => { if (alive) setReady(true); });
    const expired = () => { setUser(null); setToken(null); };
    window.addEventListener("auth:expired", expired);
    return () => { alive = false; window.removeEventListener("auth:expired", expired); };
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    acceptSession(data);
    return data;
  };
  const logout = async () => {
    try { await api.post("/auth/logout"); } finally {
      setAccessToken(null); setToken(null); setUser(null);
    }
  };
  return <AuthContext.Provider value={{ user, ready, token, login, logout }}>{children}</AuthContext.Provider>;
}

function Protected() {
  const { user, ready } = useAuth();
  if (!ready) return <div className="min-h-screen grid place-items-center text-slate-500">Loading secure workspace…</div>;
  return user?.role === "HR" ? <Layout><Outlet /></Layout> : <Navigate to="/login" replace />;
}

function LoginRoute() {
  const { user, ready } = useAuth();
  if (!ready) return <div className="min-h-screen grid place-items-center">Loading…</div>;
  return user?.role === "HR" ? <Navigate to="/" replace /> : <Login />;
}

function Root() {
  return <AuthProvider><Outlet /></AuthProvider>;
}

export const router = createBrowserRouter([
  { element: <Root />, children: [
    { path: "/login", element: <LoginRoute /> },
    { element: <Protected />, children: [
      { path: "/", element: <Dashboard /> },
      { path: "/employees", element: <Employees /> },
      { path: "/loans", element: <Loans /> },
      { path: "/vouchers", element: <Vouchers /> },
      { path: "/payroll", element: <Payroll /> }
    ]},
    { path: "*", element: <Navigate to="/" replace /> }
  ]}
]);
