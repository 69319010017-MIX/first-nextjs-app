"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { PASS_SCORE } from "@/lib/grades";

interface PassScoreValue {
  passScore: number;
  setPassScore: (score: number) => void;
}

// 1) สร้าง Context (null = ยังไม่มี Provider ครอบ)
const PassScoreContext = createContext<PassScoreValue | null>(null);

// 2) Provider: เก็บ State ไว้ที่เดียว แล้วส่งให้คอมโพเนนต์ลูกทุกชั้นที่อยู่ข้างใน
export function PassScoreProvider({ children }: { children: ReactNode }) {
  const [passScore, setPassScore] = useState(PASS_SCORE);
  return <PassScoreContext value={{ passScore, setPassScore }}>{children}</PassScoreContext>;
}

// 3) Custom Hook สำหรับอ่านค่า: ถ้าลืมครอบ Provider จะแจ้งข้อผิดพลาดที่อ่านเข้าใจได้
export function usePassScore(): PassScoreValue {
  const value = useContext(PassScoreContext);
  if (value === null) {
    throw new Error("usePassScore ต้องใช้ภายใน <PassScoreProvider>");
  }
  return value;
}