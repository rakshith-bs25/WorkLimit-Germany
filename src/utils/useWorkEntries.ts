import { useState, useEffect } from "react";
import type { WorkEntry } from "../types/WorkEntry";

const STORAGE_KEY = "worklimit_entries";

export function useWorkEntries() {
  const [entries, setEntries] = useState<WorkEntry[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: WorkEntry) => setEntries(prev => [...prev, entry]);
  const deleteEntry = (id: string) => setEntries(prev => prev.filter(e => e.id !== id));

  return { entries, addEntry, deleteEntry };
}
