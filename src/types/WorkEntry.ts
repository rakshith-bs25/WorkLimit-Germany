export interface WorkEntry {
  id: string;
  date: string;          // YYYY-MM-DD
  hours: number;
  jobType: "werkstudent" | "minijob" | "internship" | "other";
  description?: string;
}
