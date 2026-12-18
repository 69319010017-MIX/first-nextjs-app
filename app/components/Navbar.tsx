"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  { href: "/services#web", label: "พัฒนาเว็บไซต์" },
  { href: "/services#mobile", label: "พัฒนาแอปมือถือ" },
  { href: "/services#design", label: "ออกแบบ UI/UX" },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setSidebarOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow">
      <nav aria-label="เมนูหลัก" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" onClick={closeMenus} className="text-lg font-bold">
          Thitipong<span className="text-blue-400">.dev</span>
        </Link>

        {/* เมนูจอใหญ่ */}
        <ul className="hidden items-center gap-6 md:flex">
          <li>
            <Link href="/" className="hover:text-blue-300">หน้าแรก</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-300">เกี่ยวกับฉัน</Link>
          </li>
          <li>
            <Link href="/students" className="hover:text-blue-300">ระบบคะแนน</Link>
          </li>
          <li>
            <Link href="/progress" className="hover:text-blue-300">ความก้าวหน้า</Link>
          </li>
          <li className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-controls="services-menu"
              className="flex items-center gap-1 hover:text-blue-300"
            >
              บริการ
              <span className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            {dropdownOpen && (
              <ul id="services-menu" className="absolute right-0 mt-3 w-48 rounded-lg bg-white py-2 text-slate-800 shadow-lg">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={closeMenus} className="block px-4 py-2 hover:bg-slate-100">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link href="/contact" className="rounded-lg bg-brand px-4 py-2 font-semibold hover:bg-brand-dark">
              ติดต่อฉัน
            </Link>
          </li>
        </ul>

        {/* ปุ่มแฮมเบอร์เกอร์สำหรับมือถือ */}
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="เปิดเมนู"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-sidebar"
          className="rounded p-2 text-2xl md:hidden"
        >
          ☰
        </button>
      </nav>

      {/* ฉากหลังสีดำโปร่งแสง */}
      {sidebarOpen && (
        <div onClick={closeMenus} aria-hidden="true" className="fixed inset-0 z-40 bg-black/50 md:hidden" />
      )}

      {/* Sidebar มือถือ */}
      <nav
        id="mobile-sidebar"
        aria-label="เมนูสำหรับมือถือ"
        inert={!sidebarOpen}
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 p-6 transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="text-lg font-bold">เมนู</span>
          <button type="button" onClick={closeMenus} aria-label="ปิดเมนู" className="text-2xl">
            ✕
          </button>
        </div>
        <ul className="space-y-2">
          <li>
            <Link href="/" onClick={closeMenus} className="block rounded px-3 py-2 hover:bg-slate-800">หน้าแรก</Link>
          </li>
          <li>
            <Link href="/about" onClick={closeMenus} className="block rounded px-3 py-2 hover:bg-slate-800">เกี่ยวกับฉัน</Link>
          </li>
          <li>
            <Link href="/students" onClick={closeMenus} className="block rounded px-3 py-2 hover:bg-slate-800">ระบบคะแนน</Link>
          </li>
          <li>
            <Link href="/progress" onClick={closeMenus} className="block rounded px-3 py-2 hover:bg-slate-800">ความก้าวหน้า</Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              className="flex w-full items-center justify-between rounded px-3 py-2 hover:bg-slate-800"
            >
              บริการ
              <span className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            {dropdownOpen && (
              <ul className="ml-4 mt-1 space-y-1 border-l border-slate-700 pl-3">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={closeMenus} className="block rounded px-3 py-2 text-slate-300 hover:bg-slate-800">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link href="/contact" onClick={closeMenus} className="block rounded px-3 py-2 hover:bg-slate-800">ติดต่อฉัน</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}