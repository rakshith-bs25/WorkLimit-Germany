import type { WorkEntry } from "../types/WorkEntry";

export function convertToDays(hours: number): number {
  return hours > 4 ? 1 : 0.5;
}

export function calculateUsedDays(entries: WorkEntry[]): number {
  return entries.reduce((sum, e) => sum + convertToDays(e.hours), 0);
}

export function getRemainingDays(used: number): number {
  return Math.max(140 - used, 0);
}

export function getRiskLevel(used: number): "green" | "yellow" | "red" {
  if (used < 100) return "green";
  if (used < 130) return "yellow";
  return "red";
}
