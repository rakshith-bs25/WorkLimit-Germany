import React, { useState } from 'react';
import type { WorkEntry } from '../types/WorkEntry';
import { Plus } from 'lucide-react';

interface AddEntryProps {
  onAdd: (entry: WorkEntry) => void;
}

export function AddEntry({ onAdd }: AddEntryProps) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [hours, setHours] = useState<string>('');
  const [jobType, setJobType] = useState<WorkEntry['jobType']>('werkstudent');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !hours) return;

    const newEntry: WorkEntry = {
      id: crypto.randomUUID(),
      date,
      hours: parseFloat(hours),
      jobType,
      description
    };

    onAdd(newEntry);
    setHours('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-5 flex items-center gap-2">
        Log New Work Entry
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-800"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Hours worked</label>
          <input
            type="number"
            required
            min="0.5"
            step="0.5"
            placeholder="e.g. 4.5"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-800"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Type</label>
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value as WorkEntry['jobType'])}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-800"
          >
            <option value="werkstudent">Werkstudent</option>
            <option value="minijob">Minijob</option>
            <option value="internship">Internship</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="xl:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Description (Optional)</label>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="e.g. Shift at Cafe"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-800"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-sm shadow-indigo-200 flex items-center gap-2 whitespace-nowrap active:scale-[0.98]"
            >
              <Plus size={18} />
              Add
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
