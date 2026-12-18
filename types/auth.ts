// Type ของผู้ใช้และคำตอบจาก Score API (ต้องตรงกับที่ Back-End ส่งมา)
export type Role = "teacher" | "student";

export interface User {
  id: number;
  username: string;
  name: string;
  role: Role;
}

export interface LoginResponse {
  token: string;
  user: User;
}