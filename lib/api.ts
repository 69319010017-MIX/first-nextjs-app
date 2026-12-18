// ตัวช่วยเรียก Score API: แปลง Body เป็น JSON แนบ Token ให้อัตโนมัติ และแปลงคำตอบที่ไม่สำเร็จเป็น ApiError
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {
  status: number; // 0 = เชื่อมต่อเซิร์ฟเวอร์ไม่ได้
  errors?: Record<string, string>; // รายละเอียดข้อมูลที่ไม่ผ่านการตรวจ (สถานะ 400)

  constructor(status: number, message: string, errors?: Record<string, string>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

interface ApiOptions extends Omit<RequestInit, "body"> {
  body?: unknown; // Object ธรรมดา จะถูกแปลงเป็น JSON ให้
  token?: string | null; // ถ้ามี จะแนบ Header Authorization: Bearer <token>
  baseUrl?: string; // เปลี่ยนปลายทาง (ใช้ใน Server Component)
}

export async function apiFetch<T>(path: string, { body, token, baseUrl = API_URL, headers, ...init }: ApiOptions = {}): Promise<T> {
  const finalHeaders = new Headers(headers);
  if (body !== undefined) finalHeaders.set("Content-Type", "application/json");
  if (token) finalHeaders.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(baseUrl + path, {
      ...init,
      headers: finalHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err; // ถูกยกเลิกโดย Cleanup: ส่งต่อตามเดิม
    // fetch โยน Error เฉพาะเมื่อไปไม่ถึงเซิร์ฟเวอร์ เช่น API ปิดอยู่ หรือถูก CORS ปิดกั้น
    throw new ApiError(0, "เชื่อมต่อ API ไม่ได้ ตรวจว่าเปิด score-api แล้ว และตั้งค่า CORS ถูกต้อง");
  }

  if (response.status === 204) return undefined as T; // สำเร็จแต่ไม่มีข้อมูล (เช่น DELETE)
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    // fetch ไม่โยน Error เมื่อได้ 4xx/5xx จึงต้องตรวจ response.ok เอง
    const info = (data ?? {}) as { message?: string; errors?: Record<string, string> };
    throw new ApiError(response.status, info.message ?? `เกิดข้อผิดพลาด (สถานะ ${response.status})`, info.errors);
  }
  return data as T;
}