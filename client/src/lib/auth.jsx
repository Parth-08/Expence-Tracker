import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("et_token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("et_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem("et_token", token); else localStorage.removeItem("et_token");
  }, [token]);
  useEffect(() => {
    if (user) localStorage.setItem("et_user", JSON.stringify(user)); else localStorage.removeItem("et_user");
  }, [user]);

  const signout = () => { setToken(""); setUser(null); };

  const value = useMemo(() => ({ token, setToken, user, setUser, signout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const API_BASE = "http://localhost:4000";

export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : null;
}


