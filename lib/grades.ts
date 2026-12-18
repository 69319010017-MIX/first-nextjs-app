import type { Grade, ScoreSummary, Student } from "@/types/student";

export const PASS_SCORE = 50;

const gradeTable: readonly { min: number; grade: Grade }[] = [
  { min: 80, grade: "4" },
  { min: 75, grade: "3.5" },
  { min: 70, grade: "3" },
  { min: 65, grade: "2.5" },
  { min: 60, grade: "2" },
  { min: 55, grade: "1.5" },
  { min: 50, grade: "1" },
  { min: 0, grade: "0" },
];

export const getGrade = (score: number): Grade =>
  gradeTable.find((row) => score >= row.min)?.grade ?? "0";

// passScore มีค่าเริ่มต้น = PASS_SCORE จึงเรียกแบบเดิม summarize(list) ได้เหมือนหน่วยที่ 4
export function summarize(list: Student[], passScore: number = PASS_SCORE): ScoreSummary {
  const count = list.length;
  if (count === 0) {
    return { count: 0, average: 0, max: 0, passed: 0 };
  }
  const total = list.reduce((sum, s) => sum + s.score, 0);
  return {
    count,
    average: total / count,
    max: Math.max(...list.map((s) => s.score)),
    passed: list.filter((s) => s.score >= passScore).length,
  };
}