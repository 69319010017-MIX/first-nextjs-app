// ทดลอง Reducer นอก React: เป็นแค่ฟังก์ชันธรรมดา จึงรันด้วย tsx ได้เลย
import { initialStudentsState, studentsReducer, type StudentsAction } from "../lib/studentsReducer";

const actions: StudentsAction[] = [
  { type: "load_start" },
  { type: "load_success", students: [{ id: 1, name: "สมชาย ใจดี", score: 85 }] },
  { type: "add", student: { id: 2, name: "มานี มีนา", score: 68 } },
  { type: "remove", id: 1 },
  { type: "load_error", message: "เครือข่ายขัดข้อง" },
];

let state = initialStudentsState;
for (const action of actions) {
  state = studentsReducer(state, action);
  const names = state.students.map((s) => s.name).join(", ") || "(ว่าง)";
  console.log(`${action.type.padEnd(12)} → status: ${state.status.padEnd(7)} | รายชื่อ: ${names} | error: ${state.error || "-"}`);
}

// Reducer ไม่แก้ State เดิม (Immutable) แต่สร้างออบเจกต์ใหม่เสมอ
const before = state;
const after = studentsReducer(before, { type: "add", student: { id: 3, name: "ปิติ ชูใจ", score: 76 } });
console.log("ก่อน add มี", before.students.length, "คน | หลัง add มี", after.students.length, "คน | เป็นออบเจกต์เดียวกันหรือไม่:", before === after);

// ❌ ลองลบ // บรรทัดล่าง แล้วสั่ง tsc: TypeScript ไม่ยอมให้ส่ง Action ที่ไม่มีอยู่จริง
// studentsReducer(state, { type: "clear" });