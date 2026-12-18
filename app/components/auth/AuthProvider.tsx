"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { apiFetch } from "@/lib/api";
import type { LoginResponse, User } from "@/types/auth";

const TOKEN_KEY = "score-token"; // ชื่อคีย์ใน localStorage

interface AuthValue {
  user: User | null;
  token: string | null;
  ready: boolean; // false = กำลังตรวจ Token ที่เก็บไว้ตอนเปิดหน้า
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // เปิดหน้าเว็บ: อ่าน Token ที่เคยเก็บ แล้วถาม API ว่ายังใช้ได้หรือไม่
  // (localStorage มีเฉพาะในเบราว์เซอร์ จึงต้องอ่านใน Effect ไม่ใช่ตอน Render)
  useEffect(() => {
    async function restore() {
      const saved = localStorage.getItem(TOKEN_KEY);
      if (saved) {
        try {
          const data = await apiFetch<{ user: User }>("/api/profile", { token: saved });
          setToken(saved);
          setUser(data.user);
        } catch {
          localStorage.removeItem(TOKEN_KEY); // Token หมดอายุหรือถูกแก้ไข: ทิ้งไป
        }
      }
      setReady(true);
    }
    restore();
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    // ถ้ารหัสผิด apiFetch จะโยน ApiError (401) ให้ฟอร์มนำไปแสดง
    const data = await apiFetch<LoginResponse>("/api/login", { method: "POST", body: { username, password } });
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  // useMemo: สร้าง Object ใหม่เฉพาะเมื่อค่าข้างในเปลี่ยน คอมโพเนนต์ที่ใช้ Context จะไม่ Render ใหม่โดยไม่จำเป็น
  const value = useMemo(() => ({ user, token, ready, login, logout }), [user, token, ready, login, logout]);
  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth ต้องใช้ภายใน <AuthProvider>");
  return value;
}