import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext();

// Regex para validar: +254 seguido de 9 dígitos
const VALID_REGEX = /^\+254\d{9}$/;

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("auth");
    if (saved) {
      try {
        const { ok, phone } = JSON.parse(saved);
        setIsAuthenticated(Boolean(ok));
        setPhone(phone || "");
      } catch {}
    }
  }, []);

  // login válido se casar com regex
  const login = (inputPhone) => {
    const ok = VALID_REGEX.test(String(inputPhone).trim());
    setIsAuthenticated(ok);
    setPhone(inputPhone);
    localStorage.setItem("auth", JSON.stringify({ ok, phone: inputPhone }));
    return ok;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setPhone("");
    localStorage.removeItem("auth");
  };

  const value = useMemo(() => ({ isAuthenticated, phone, login, logout }), [isAuthenticated, phone]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
