import { students } from "@/data/students";

export async function GET() {
  return Response.json(students);
}