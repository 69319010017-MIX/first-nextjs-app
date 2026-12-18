"use client";

import type { SortBy } from "@/types/student";
import { usePassScore } from "./PassScoreContext";

interface ToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sortBy: SortBy;
  onSortChange: (value: SortBy) => void;
  loading: boolean;
  onReload: () => void;
}

// Controlled Component: ค่าในช่องกรอกมาจาก Props ทั้งหมด Toolbar ไม่เก็บ State เอง
export default function Toolbar({ query, onQueryChange, sortBy, onSortChange, loading, onReload }: ToolbarProps) {
  const { passScore, setPassScore } = usePassScore();

  return (
    <div className="space-y-3 rounded-xl bg-white p-4 shadow">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onReload}
          disabled={loading}
          className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {loading ? "กำลังโหลด..." : "โหลดข้อมูลใหม่"}
        </button>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="🔍 ค้นหาชื่อ..."
          aria-label="ค้นหาชื่อนักศึกษา"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
        />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortBy)}
          aria-label="เรียงลำดับ"
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="score">เรียงตามคะแนน (มาก → น้อย)</option>
          <option value="name">เรียงตามชื่อ (ก → ฮ)</option>
        </select>
      </div>
      <label className="flex items-center gap-3 text-sm text-slate-600">
        เกณฑ์ผ่าน
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={passScore}
          onChange={(e) => setPassScore(Number(e.target.value))}
          className="flex-1 accent-blue-600"
        />
        <strong className="w-16 text-right text-slate-900">{passScore} คะแนน</strong>
      </label>
    </div>
  );
}