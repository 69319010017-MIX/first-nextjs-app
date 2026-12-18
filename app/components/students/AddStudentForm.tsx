"use client";

import { useState, type FormEvent } from "react";

interface AddStudentFormProps {
  // คืน Promise ที่ได้ true เมื่อ API บันทึกสำเร็จ ฟอร์มจะล้างช่องกรอกเฉพาะกรณีนี้
  onAdd: (name: string, score: number) => Promise<boolean>;
}

export default function AddStudentForm({ onAdd }: AddStudentFormProps) {
  // State ของช่องกรอกอยู่ในฟอร์มเอง เพราะไม่มีคอมโพเนนต์อื่นต้องใช้
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [saving, setSaving] = useState(false); // ระหว่างรอ API ปิดปุ่มไว้ กันกดซ้ำ

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const ok = await onAdd(name.trim(), score === "" ? Number.NaN : Number(score));
    setSaving(false);
    if (ok) {
      setName("");
      setScore("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow sm:flex-row">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่อ-นามสกุล"
        aria-label="ชื่อ-นามสกุล"
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
      />
      <input
        type="number"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        placeholder="คะแนน"
        aria-label="คะแนน"
        className="rounded-lg border border-slate-300 px-3 py-2 sm:w-32"
      />
      <button
        type="submit"
        disabled={saving}
        className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
      >
        {saving ? "กำลังบันทึก..." : "+ เพิ่มนักศึกษา"}
      </button>
    </form>
  );
}