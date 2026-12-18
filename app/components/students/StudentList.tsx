"use client";

import type { Student } from "@/types/student";
import StudentRow from "./StudentRow";

interface StudentListProps {
  students: Student[];
  total: number; // จำนวนทั้งหมดก่อนกรอง ใช้แยกกรณี "ยังไม่มีข้อมูล" กับ "ค้นไม่พบ"
  loading: boolean;
  query: string;
  onDelete?: (id: number) => void;
}

export default function StudentList({ students, total, loading, query, onDelete }: StudentListProps) {
  if (loading && total === 0) {
    return <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">⏳ กำลังโหลดข้อมูลนักศึกษา...</p>;
  }
  if (total === 0) {
    return (
      <p className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        ยังไม่มีข้อมูลในฐานข้อมูล หรือกด &quot;โหลดข้อมูลใหม่&quot;
      </p>
    );
  }
  if (students.length === 0) {
    return (
      <p className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        ไม่พบนักศึกษาที่ชื่อตรงกับ &quot;{query.trim()}&quot;
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-xl bg-white shadow">
      {students.map((student) => (
        <StudentRow key={student.id} student={student} onDelete={onDelete} />
      ))}
    </ul>
  );
}