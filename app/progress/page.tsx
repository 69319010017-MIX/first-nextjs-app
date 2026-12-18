import type { Metadata } from "next";
import Link from "next/link";
import { milestones } from "@/data/milestones";
import { countBy } from "@/lib/progress";
import type { Milestone, Status } from "@/types/progress";

export const metadata: Metadata = {
  title: "ความก้าวหน้าการเรียน | Thitipong.dev",
};

const statusStyle: Record<Status, { label: string; badge: string; dot: string }> = {
  done: { label: "เสร็จแล้ว", badge: "bg-green-100 text-green-700", dot: "bg-green-500" },
  "in-progress": { label: "กำลังเรียน", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  planned: { label: "เร็ว ๆ นี้", badge: "bg-slate-100 text-slate-500", dot: "bg-slate-300" },
};

interface MilestoneCardProps {
  milestone: Milestone;
}

function MilestoneCard({ milestone }: MilestoneCardProps) {
  const { unit, title, skills, status, link } = milestone;
  const style = statusStyle[status];

  return (
    <li className="relative pl-8">
      <span className={`absolute -left-[9px] top-6 h-4 w-4 rounded-full ring-4 ring-slate-50 ${style.dot}`} />
      <article className="rounded-xl bg-white p-5 shadow">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-slate-500">หน่วยที่ {unit}</span>
          <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${style.badge}`}>{style.label}</span>
        </div>
        <h2 className="mb-3 text-lg font-bold">{title}</h2>
        <ul className="mb-3 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill} className="rounded bg-slate-100 px-2 py-1 text-sm text-slate-700">
              {skill}
            </li>
          ))}
        </ul>
        {link && (
          <Link href={link.href} className="text-sm font-semibold text-brand hover:underline">
            ดูผลงาน: {link.label} →
          </Link>
        )}
      </article>
    </li>
  );
}

export default function ProgressPage() {
  const counts = countBy(milestones, (m) => m.status);
  const done = counts.done ?? 0;
  const percent = Math.round((done / milestones.length) * 100);

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">เส้นทางการเรียนรู้ของฉัน</h1>
      <p className="mb-6 text-slate-600">ผลงานที่พัฒนาต่อเนื่องในโปรเจกต์เดียว ตั้งแต่หน่วยที่ 1 จนถึงปัจจุบัน</p>

      <div className="mb-10 rounded-xl bg-white p-5 shadow">
        <div className="mb-2 flex justify-between text-sm font-semibold">
          <span>เรียนจบแล้ว {done} จาก {milestones.length} หน่วย</span>
          <span className="text-brand">{percent}%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-200">
          <div className="h-3 rounded-full bg-brand" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          กำลังเรียน {counts["in-progress"] ?? 0} หน่วย · รอเรียน {counts.planned ?? 0} หน่วย
        </p>
      </div>

      <ol className="ml-2 space-y-6 border-l-2 border-slate-200">
        {milestones.map((m) => (
          <MilestoneCard key={m.unit} milestone={m} />
        ))}
      </ol>
    </section>
  );
}