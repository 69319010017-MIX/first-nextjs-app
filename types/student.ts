export interface Student {
  id: number;
  name: string;
  score: number;
}

export type Grade = "4" | "3.5" | "3" | "2.5" | "2" | "1.5" | "1" | "0";

export type SortBy = "score" | "name";

export interface ScoreSummary {
  count: number;
  average: number;
  max: number;
  passed: number;
}