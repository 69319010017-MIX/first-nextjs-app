"use client";

import { useState } from "react";
import { getGrade, summarize, PASS_SCORE } from "@/lib/grades";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function StudentBoard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("score");
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  async function loadStudents() {
    setLoading(true);
    setError("");
    try {
      await wait(800);
      const response = await fetch("/api/students");
      if (!response.ok) {
        throw new Error(`โหลดข้อมูลไม่สำเร็จ (สถานะ ${response.status})`);
      }
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleAdd(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const value = Number(score);

    if (trimmedName === "" || score === "" || value < 0 || value > 100) {
      setError("กรุณากรอกชื่อ และคะแนนระหว่าง 0–100");
      return;
    }

    const newStudent = { id: Date.now(), name: trimmedName, score: value };
    setStudents([...students, newStudent]);
    setName("");
    setScore("");
    setError("");
  }

  function handleDelete(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  const keyword = query.trim().toLowerCase();
  const visible = [...students]
    .filter((s) => s.name.toLowerCase().includes(keyword))
    .sort((a, b) => (sortBy === "score" ? b.score - a.score : a.name.localeCompare(b.name, "th")));
  const { count, average, max, passed } = summarize(visible);

  let listContent;
  if (loading && students.length === 0) {
    listContent = <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">⏳ กำลังโหลดข้อมูล...</p>;
  } else if (students.length === 0) {
    listContent = (
      <p className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        ยังไม่มีข้อมูล กดปุ่ม &quot;โหลดข้อมูลจากเซิร์ฟเวอร์&quot; เพื่อเริ่มต้น
      </p>
    );
  } else if (visible.length === 0) {
    listContent = <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">ไม่พบชื่อที่ตรงกับ &quot;{query}&quot;</p>;
  } else {
    listContent = (
      <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow">
        {visible.map((s) => {
          const grade = getGrade(s.score);
          const badgeColor = s.score >= PASS_SCORE ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";
          return (
            <li key={s.id} className="flex items-center justify-between gap-3 p-4">
              <span className="font-medium">{s.name}</span>
              <span className="flex items-center gap-3">
                <span className="text-slate-600">{s.score} คะแนน</span>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${badgeColor}`}>เกรด {grade}</span>
                <button
                  type="button"
                  onClick={() => handleDelete(s.id)}
                  aria-label={`ลบ ${s.name}`}
                  className="rounded px-2 py-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  ✕
                </button>
              </span>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={loadStudents}
          disabled={loading}
          className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {loading ? "กำลังโหลด..." : "โหลดข้อมูลจากเซิร์ฟเวอร์"}
        </button>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 ค้นหาชื่อ..."
          aria-label="ค้นหาชื่อนักศึกษา"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="เรียงลำดับ"
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="score">เรียงตามคะแนน (มาก → น้อย)</option>
          <option value="name">เรียงตามชื่อ (ก → ฮ)</option>
        </select>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
          ⚠️ {error}
        </p>
      )}

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-white p-4 shadow">
          <dt className="text-sm text-slate-500">จำนวนที่แสดง</dt>
          <dd className="text-2xl font-bold">{count} คน</dd>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <dt className="text-sm text-slate-500">คะแนนเฉลี่ย</dt>
          <dd className="text-2xl font-bold">{average.toFixed(1)}</dd>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <dt className="text-sm text-slate-500">คะแนนสูงสุด</dt>
          <dd className="text-2xl font-bold">{max}</dd>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <dt className="text-sm text-slate-500">ผ่านเกณฑ์ {PASS_SCORE}</dt>
          <dd className="text-2xl font-bold text-green-600">{passed} คน</dd>
        </div>
      </dl>

      {listContent}

      <form onSubmit={handleAdd} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow sm:flex-row">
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
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700">
          + เพิ่มนักศึกษา
        </button>
      </form>
    </div>
  );
}