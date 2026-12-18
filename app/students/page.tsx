import StudentBoard from "@/app/components/StudentBoard";

export const metadata = {
  title: "ระบบคะแนนนักศึกษา | Thitipong.dev",
};

export default function StudentsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">ระบบคะแนนนักศึกษา</h1>
      <p className="mb-8 text-slate-600">
        ตัวอย่างการใช้ Modern JavaScript (ES6+) สร้างหน้าเว็บเชิงโต้ตอบ: โหลดข้อมูล ค้นหา เรียงลำดับ เพิ่ม และลบ
      </p>
      <StudentBoard />
    </section>
  );
}