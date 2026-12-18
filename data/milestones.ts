import type { Milestone } from "@/types/progress";

export const milestones: Milestone[] = [
  {
    unit: 1,
    title: "เริ่มต้น Next.js + Docker + Git",
    skills: ["Next.js App Router", "Docker Compose", "Git Branch / Merge"],
    status: "done",
    link: { href: "/about", label: "หน้าเกี่ยวกับฉัน" },
  },
  {
    unit: 2,
    title: "ออกแบบ Responsive ด้วย Tailwind CSS",
    skills: ["Semantic HTML5", "Tailwind CSS", "Navbar + Sidebar"],
    status: "done",
    link: { href: "/services", label: "หน้าบริการ" },
  },
  {
    unit: 3,
    title: "เว็บเชิงโต้ตอบด้วย JavaScript ES6+",
    skills: ["Array Methods", "Event", "async/await + fetch"],
    status: "done",
    link: { href: "/students", label: "ระบบคะแนน" },
  },
  {
    unit: 4,
    title: "เพิ่มความปลอดภัยของโค้ดด้วย TypeScript",
    skills: ["Interface / Type", "Union Type", "Generics"],
    status: "done",
    link: { href: "/progress", label: "หน้าความก้าวหน้า" },
  },
  {
    unit: 5,
    title: "คอมโพเนนต์และ State ด้วย React",
    skills: ["Props", "useState", "useEffect", "useReducer", "Context"],
    status: "in-progress",
    link: { href: "/students", label: "ระบบคะแนน (แบบคอมโพเนนต์)" },
  },
  {
    unit: 6,
    title: "เชื่อมต่อ RESTful API และยืนยันตัวตน",
    skills: ["fetch", "JWT", "ฐานข้อมูล"],
    status: "planned",
  },
];