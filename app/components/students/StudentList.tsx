import type { Student } from "@/types/student";
import StudentRow from "./StudentRow";

interface StudentListProps {
  students: Student[]; // รายชื่อที่กรองและเรียงแล้ว
  total: number; // จำนวนทั้งหมดก่อนกรอง ใช้แยกกรณี "ยังไม่มีข้อมูล" กับ "ค้นไม่พบ"
  loading: boolean;
  query: string;
  onDelete: (id: number) => void;
}

export default function StudentList({ students, total, loading, query, onDelete }: StudentListProps) {
  // Conditional Rendering: คืน JSX คนละแบบตามสถานการณ์ (Early Return)
  if (loading && total === 0) {
    return <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">⏳ กำลังโหลดข้อมูล...</p>;
  }
  if (total === 0) {
    return (
      <p className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        ยังไม่มีข้อมูล เพิ่มนักศึกษาด้วยฟอร์มด้านล่าง หรือกด &quot;โหลดข้อมูลใหม่&quot;
      </p>
    );
  }
  if (students.length === 0) {
    return <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">ไม่พบชื่อที่ตรงกับ &quot;{query}&quot;</p>;
  }

  return (
    <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow">
      {students.map((s) => (
        <StudentRow key={s.id} student={s} onDelete={onDelete} />
      ))}
    </ul>
  );
}