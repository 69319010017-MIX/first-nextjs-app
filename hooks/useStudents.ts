"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { initialStudentsState, studentsReducer } from "@/lib/studentsReducer";
import type { Student } from "@/types/student";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Custom Hook: รวม State + Effect ของข้อมูลนักศึกษาไว้ที่เดียว คอมโพเนนต์เรียกใช้เหมือน Hook ทั่วไป
export function useStudents() {
  const [state, dispatch] = useReducer(studentsReducer, initialStudentsState);
  const [reloadKey, setReloadKey] = useState(0); // เปลี่ยนค่าเมื่อต้องการโหลดใหม่

  // Effect: ทำงานหลัง Render ครั้งแรก (Mount) และทุกครั้งที่ reloadKey เปลี่ยน
  useEffect(() => {
    const controller = new AbortController();
    console.log(`[useStudents] เริ่มโหลดข้อมูล (ครั้งที่ ${reloadKey + 1})`);

    async function load() {
      dispatch({ type: "load_start" });
      try {
        await wait(800); // จำลองเครือข่ายช้า
        const response = await fetch("/api/students", { signal: controller.signal });
        if (!response.ok) throw new Error(`โหลดข้อมูลไม่สำเร็จ (สถานะ ${response.status})`);
        const data: Student[] = await response.json();
        dispatch({ type: "load_success", students: data });
      } catch (err) {
        if (controller.signal.aborted) return; // ถูกยกเลิกโดย Cleanup ไม่ใช่ข้อผิดพลาด
        dispatch({ type: "load_error", message: err instanceof Error ? err.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ" });
      }
    }

    load();

    // Cleanup: ทำงานก่อน Effect รอบใหม่ และเมื่อออกจากหน้า (Unmount) เพื่อยกเลิกคำขอที่ค้างอยู่
    return () => {
      console.log(`[useStudents] Cleanup: ยกเลิกการโหลดครั้งที่ ${reloadKey + 1}`);
      controller.abort();
    };
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  // ตรวจข้อมูลแล้วส่ง Action ให้ Reducer คืน true/false ให้ฟอร์มรู้ผล
  const addStudent = useCallback((name: string, score: number): boolean => {
    if (name === "" || Number.isNaN(score) || score < 0 || score > 100) {
      dispatch({ type: "show_error", message: "กรุณากรอกชื่อ และคะแนนระหว่าง 0–100" });
      return false;
    }
    dispatch({ type: "add", student: { id: Date.now(), name, score } });
    return true;
  }, []);

  const removeStudent = useCallback((id: number) => dispatch({ type: "remove", id }), []);

  return { ...state, loading: state.status === "loading", reload, addStudent, removeStudent };
}