"use client";

import { useState } from "react";
import { useStudents } from "@/hooks/useStudents";
import type { SortBy } from "@/types/student";
import AddStudentForm from "./students/AddStudentForm";
import { PassScoreProvider } from "./students/PassScoreContext";
import StudentList from "./students/StudentList";
import SummaryCards from "./students/SummaryCards";
import Toolbar from "./students/Toolbar";

// คอมโพเนนต์แม่: ถือ State ที่ลูกหลายตัวใช้ร่วมกัน (Lifting State Up) แล้วส่งลงไปทาง Props
export default function StudentBoard() {
  const { students, loading, error, reload, addStudent, removeStudent } = useStudents();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("score");

  // Derived Data: คำนวณใหม่ทุกครั้งที่ Render จาก State ที่มีอยู่
  const keyword = query.trim().toLowerCase();
  const visible = students
    .filter((s) => s.name.toLowerCase().includes(keyword))
    .sort((a, b) => (sortBy === "score" ? b.score - a.score : a.name.localeCompare(b.name, "th")));

  return (
    <PassScoreProvider>
      <div className="space-y-6">
        <Toolbar
          query={query}
          onQueryChange={setQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          loading={loading}
          onReload={reload}
        />

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
            ⚠️ {error}
          </p>
        )}

        <SummaryCards students={visible} />
        <StudentList students={visible} total={students.length} loading={loading} query={query} onDelete={removeStudent} />
        <AddStudentForm onAdd={addStudent} />
      </div>
    </PassScoreProvider>
  );
}