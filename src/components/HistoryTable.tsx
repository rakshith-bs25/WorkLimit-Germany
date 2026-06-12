import type { WorkEntry } from '../types/WorkEntry';
import { convertToDays } from '../utils/calculations';
import { Trash2 } from 'lucide-react';

interface HistoryTableProps {
  entries: WorkEntry[];
  onDelete: (id: string) => void;
}

export function HistoryTable({ entries, onDelete }: HistoryTableProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500 bg-white rounded-xl border border-slate-200 shadow-sm">
        <p className="text-lg mb-1">No work entries yet.</p>
        <p className="text-sm">Add one above to start tracking!</p>
      </div>
    );
  }

  const sortedEntries = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="w-full text-left text-sm text-slate-600">
        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200 tracking-wider">
          <tr>
            <th className="px-6 py-4 font-semibold">Date</th>
            <th className="px-6 py-4 font-semibold">Job Type</th>
            <th className="px-6 py-4 font-semibold">Hours</th>
            <th className="px-6 py-4 font-semibold">Converted Days</th>
            <th className="px-6 py-4 font-semibold">Description</th>
            <th className="px-6 py-4 font-semibold text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sortedEntries.map((entry) => (
            <tr key={entry.id} className="hover:bg-slate-50/80 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">{entry.date}</td>
              <td className="px-6 py-4 capitalize">{entry.jobType}</td>
              <td className="px-6 py-4">{entry.hours}</td>
              <td className="px-6 py-4 font-semibold text-indigo-600">
                <span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md">
                  {convertToDays(entry.hours)}
                </span>
              </td>
              <td className="px-6 py-4 max-w-xs truncate" title={entry.description}>{entry.description || '-'}</td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => onDelete(entry.id)}
                  className="text-slate-400 hover:text-rose-600 p-2 hover:bg-rose-50 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-rose-200"
                  title="Delete Entry"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
