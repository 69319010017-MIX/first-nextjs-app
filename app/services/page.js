export const metadata = {
  title: "บริการ | Thitipong.dev",
};

const services = [
  { id: "web", icon: "🌐", title: "พัฒนาเว็บไซต์", detail: "สร้างเว็บไซต์ด้วย Next.js ที่รองรับทุกขนาดหน้าจอ" },
  { id: "mobile", icon: "📱", title: "พัฒนาแอปมือถือ", detail: "ออกแบบหน้าจอที่ใช้งานง่ายบนมือถือเป็นอันดับแรก" },
  { id: "design", icon: "✏️", title: "ออกแบบ UI/UX", detail: "จัดวางหน้าจอให้สวยงาม อ่านง่าย และเข้าถึงได้ทุกคน" },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">บริการของฉัน</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((item) => (
          <article key={item.id} id={item.id} className="scroll-mt-20 rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-semibold">
              {item.icon} {item.title}
            </h2>
            <p className="text-slate-600">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}