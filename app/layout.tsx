import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({ subsets: ["thai", "latin"] });

export const metadata: Metadata = {
  title: "ฐิติพงศ์ | Front-End Developer",
  description: "เว็บไซต์แฟ้มสะสมผลงานของนักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.className} flex min-h-screen flex-col bg-slate-50 text-slate-800`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}