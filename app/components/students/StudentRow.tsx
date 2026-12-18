"use client";

import { getGrade } from "@/lib/grades";
import type { Student } from "@/types/student";
import { usePassScore } from "./PassScoreContext";

interface StudentRowProps {
  student: Student;
  onDelete?: (id: number) => void; // ไม่ส่งมา = ไม่มีสิทธิ์ลบ จึงไม่แสดงปุ่ม ✕
}

export default function StudentRow({ student, onDelete }: StudentRowProps) {
  const { passScore } = usePassScore();
  const passed = student.score >= passScore;
  const badgeColor = passed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";

  return (
    <li className="flex items-center justify-between px-4 py-3">
      <span className="font-medium">{student.name}</span>
      <span className="flex items-center gap-3">
        <span className="text-slate-600">{student.score} คะแนน</span>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${badgeColor}`}>เกรด {getGrade(student.score)}</span>
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(student.id)}
            aria-label={`ลบ ${student.name}`}
            className="rounded px-2 py-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </button>
        )}
      </span>
    </li>
  );
}