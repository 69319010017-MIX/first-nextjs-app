// Server Component (ไม่มี "use client"): สร้าง HTML ส่วนหัวที่เซิร์ฟเวอร์ แล้วฝัง Client Component ไว้ข้างใน
import StudentBoard from "@/app/components/StudentBoard";

export const metadata = {
  title: "ระบบคะแนนนักศึกษา | Thitipong.dev",
};

export default function StudentsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">ระบบคะแนนนักศึกษา</h1>
      <p className="mb-8 text-slate-600">
        สร้างจากคอมโพเนนต์ React ย่อย 6 ชิ้น: โหลดข้อมูลอัตโนมัติด้วย useEffect ค้นหา เรียงลำดับ ปรับเกณฑ์ผ่าน เพิ่ม และลบ
      </p>
      <StudentBoard />
    </section>
  );
}