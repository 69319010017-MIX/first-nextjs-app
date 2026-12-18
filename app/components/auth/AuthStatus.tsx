"use client";

import Link from "next/link";
import { useAuth } from "./AuthProvider";

// แสดงสถานะการเข้าสู่ระบบใน Navbar
export default function AuthStatus() {
  const { user, ready, logout } = useAuth();

  if (!ready) return <span className="text-sm text-slate-400">...</span>;
  if (!user) {
    return (
      <Link href="/login" className="rounded-lg border border-blue-400 px-3 py-1.5 text-sm font-semibold text-blue-200 hover:bg-slate-800">
        เข้าสู่ระบบ
      </Link>
    );
  }
  return (
    <span className="flex items-center gap-2 text-sm">
      <span>
        👤 {user.name} <span className="text-slate-400">({user.role === "teacher" ? "ครู" : "นักศึกษา"})</span>
      </span>
      <button type="button" onClick={logout} className="rounded border border-slate-600 px-2 py-1 hover:bg-slate-800">
        ออกจากระบบ
      </button>
    </span>
  );
}