"use client";

import { summarize } from "@/lib/grades";
import type { Student } from "@/types/student";
import StatCard from "../StatCard";
import { usePassScore } from "./PassScoreContext";

export default function SummaryCards({ students }: { students: Student[] }) {
  const { passScore } = usePassScore();
  // Derived Data: คำนวณจาก Props + Context ทุกครั้งที่ Render ไม่ต้องเก็บเป็น State
  const { count, average, max, passed } = summarize(students, passScore);

  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatCard label="จำนวนที่แสดง" value={`${count} คน`} />
      <StatCard label="คะแนนเฉลี่ย" value={average.toFixed(1)} />
      <StatCard label="คะแนนสูงสุด" value={max} />
      <StatCard label={`ผ่านเกณฑ์ ${passScore}`} value={`${passed} คน`} highlight />
    </dl>
  );
}