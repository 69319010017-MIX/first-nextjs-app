// ===== 1) Type Annotation และ Type Inference =====
const studentName: string = "สมชาย"; // ระบุชนิดเอง
const score = 85; // TypeScript อนุมานเองว่าเป็น number
console.log(studentName, score, typeof score);

// ===== 2) Interface และ Optional Property (?) =====
interface Student {
  id: number;
  name: string;
  score: number;
  nickname?: string;
}

const students: Student[] = [
  { id: 1, name: "สมชาย", score: 85, nickname: "ชาย" },
  { id: 2, name: "สมหญิง", score: 92 },
  { id: 3, name: "สมศักดิ์", score: 47 },
];

// ===== 3) Union Type + Literal Type: มีได้แค่ค่าที่กำหนด =====
type Status = "ผ่าน" | "ไม่ผ่าน";
const getStatus = (s: Student): Status => (s.score >= 50 ? "ผ่าน" : "ไม่ผ่าน");

// ===== 4) ฟังก์ชันที่ระบุชนิดของพารามิเตอร์และค่าที่คืน =====
function average(list: Student[]): number {
  return list.reduce((sum, s) => sum + s.score, 0) / list.length;
}

for (const s of students) {
  console.log(`${s.name} (${s.nickname ?? "-"}) ${s.score} คะแนน → ${getStatus(s)}`);
}
console.log("ค่าเฉลี่ย:", average(students).toFixed(2));

// ===== 5) Generics: ฟังก์ชันเดียวใช้ได้กับข้อมูลหลายชนิด =====
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}
console.log(firstItem(students)?.name, firstItem([10, 20, 30]), firstItem<string>([]));

// ===== 6) Utility Types: Pick และ Partial =====
type StudentPreview = Pick<Student, "name" | "score">;
const preview: StudentPreview = { name: "มานี", score: 68 };
const update: Partial<Student> = { score: 90 };
console.log(preview, { ...students[1], ...update });

// ทำให้ไฟล์นี้เป็น Module: ชื่อตัวแปรและ Type ภายในไฟล์จะไม่ชนกับไฟล์อื่น
export {};