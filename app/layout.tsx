import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./components/auth/AuthProvider";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({ subsets: ["thai", "latin"] });

export const metadata: Metadata = {
  title: "Thitipong.dev",
  description: "พอร์ตโฟลิโอและระบบคะแนนนักศึกษา",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.className} flex min-h-screen flex-col bg-slate-50 text-slate-800`}>
        {/* AuthProvider เป็น Client Component แต่ layout ยังเป็น Server Component ได้ เพราะส่งหน้าเว็บเข้าไปทาง children */}
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}