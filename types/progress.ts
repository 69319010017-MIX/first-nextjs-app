export type Status = "done" | "in-progress" | "planned";

export interface Milestone {
  unit: number;
  title: string;
  skills: string[];
  status: Status;
  link?: { href: string; label: string };
}