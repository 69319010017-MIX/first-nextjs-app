"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { ApiError, apiFetch } from "@/lib/api";
import { initialStudentsState, studentsReducer } from "@/lib/studentsReducer";
import type { Student } from "@/types/student";

const messageOf = (err: unknown) => (err instanceof ApiError ? err.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");

// Custom Hook: รวม State + การเรียก Score API ของข้อมูลนักศึกษาไว้ที่เดียว
export function useStudents() {
  const [state, dispatch] = useReducer(studentsReducer, initialStudentsState);
  const [reloadKey, setReloadKey] = useState(0);
  const { token, logout } = useAuth();

  // โหลดรายชื่อจากฐานข้อมูลผ่าน API: ตอน Mount และทุกครั้งที่ reloadKey เปลี่ยน
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      dispatch({ type: "load_start" });
      try {
        const data = await apiFetch<Student[]>("/api/students", { signal: controller.signal });
        dispatch({ type: "load_success", students: data });
      } catch (err) {
        if (controller.signal.aborted) return; // ถูกยกเลิกโดย Cleanup ไม่ใช่ข้อผิดพลาด
        dispatch({ type: "load_error", message: messageOf(err) });
      }
    }

    load();
    return () => controller.abort();
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  // จัดการ Error ของคำขอที่ต้องใช้ Token: 401 = Token หมดอายุ ให้ออกจากระบบ
  const handleError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) logout();
      dispatch({ type: "show_error", message: messageOf(err) });
    },
    [logout],
  );

  // เพิ่ม: ตรวจเบื้องต้นที่หน้าเว็บก่อน (ผู้ใช้รู้ผลทันที) แล้วให้ API ตรวจซ้ำและบันทึกลงฐานข้อมูล
  const addStudent = useCallback(
    async (name: string, score: number): Promise<boolean> => {
      if (name === "" || Number.isNaN(score) || score < 0 || score > 100) {
        dispatch({ type: "show_error", message: "กรุณากรอกชื่อ และคะแนนระหว่าง 0–100" });
        return false;
      }
      try {
        const created = await apiFetch<Student>("/api/students", { method: "POST", body: { name, score }, token });
        dispatch({ type: "add", student: created }); // ใช้ข้อมูลที่ API ส่งกลับ (มี id จริงจากฐานข้อมูล)
        return true;
      } catch (err) {
        handleError(err);
        return false;
      }
    },
    [token, handleError],
  );

  const removeStudent = useCallback(
    async (id: number) => {
      try {
        await apiFetch<void>(`/api/students/${id}`, { method: "DELETE", token });
        dispatch({ type: "remove", id });
      } catch (err) {
        handleError(err);
      }
    },
    [token, handleError],
  );

  return { ...state, loading: state.status === "loading", reload, addStudent, removeStudent };
}