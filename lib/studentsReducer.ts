import type { Student } from "@/types/student";

// สถานะของข้อมูลนักศึกษาทั้งหมดรวมไว้ในออบเจกต์เดียว
export interface StudentsState {
  students: Student[];
  status: "idle" | "loading" | "ready" | "error";
  error: string;
}

// Action ทุกแบบที่เกิดขึ้นได้ (Discriminated Union: แยกกันด้วย type)
export type StudentsAction =
  | { type: "load_start" }
  | { type: "load_success"; students: Student[] }
  | { type: "load_error"; message: string }
  | { type: "add"; student: Student }
  | { type: "remove"; id: number }
  | { type: "show_error"; message: string };

export const initialStudentsState: StudentsState = { students: [], status: "idle", error: "" };

// Reducer = ฟังก์ชันบริสุทธิ์ (Pure Function): รับ State เดิม + Action แล้วคืน State ใหม่ ห้ามแก้ของเดิม
export function studentsReducer(state: StudentsState, action: StudentsAction): StudentsState {
  switch (action.type) {
    case "load_start":
      return { ...state, status: "loading", error: "" };
    case "load_success":
      return { students: action.students, status: "ready", error: "" };
    case "load_error":
      return { ...state, status: "error", error: action.message };
    case "add":
      return { ...state, students: [...state.students, action.student], error: "" };
    case "remove":
      return { ...state, students: state.students.filter((s) => s.id !== action.id) };
    case "show_error":
      return { ...state, error: action.message };
  }
}