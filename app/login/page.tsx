// Server Component: ส่วนหัวของหน้า + ฟอร์ม (Client Component)
import LoginForm from "./LoginForm";

export const metadata = {
  title: "เข้าสู่ระบบ | Thitipong.dev",
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">เข้าสู่ระบบ</h1>
      <p className="mb-6 text-slate-600">เข้าสู่ระบบด้วยบัญชีครูเพื่อเพิ่ม แก้ไข และลบคะแนนนักศึกษา</p>
      <LoginForm />
      <p className="mt-4 text-sm text-slate-500">บัญชีทดสอบ: teacher / password123</p>
    </section>
  );
}