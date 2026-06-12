import { ProgressBar } from './ProgressBar';
import { AddEntry } from './AddEntry';
import { HistoryTable } from './HistoryTable';
import { useWorkEntries } from '../utils/useWorkEntries';
import { calculateUsedDays, getRemainingDays, getRiskLevel } from '../utils/calculations';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

export function Dashboard() {
  const { entries, addEntry, deleteEntry } = useWorkEntries();

  const usedDays = calculateUsedDays(entries);
  const remainingDays = getRemainingDays(usedDays);
  const risk = getRiskLevel(usedDays);

  const StatusIcon = risk === 'green' ? CheckCircle2 : risk === 'yellow' ? AlertTriangle : AlertCircle;
  const statusColor = risk === 'green' ? 'text-emerald-600 border-emerald-200' : risk === 'yellow' ? 'text-amber-600 border-amber-200' : 'text-rose-600 border-rose-200';
  const statusBg = risk === 'green' ? 'bg-emerald-50' : risk === 'yellow' ? 'bg-amber-50' : 'bg-rose-50';
  
  let statusText = "SAFE: You are well within your legal limits.";
  if (risk === 'yellow') statusText = "WARNING: Approaching the 140-day limit.";
  if (risk === 'red') statusText = "DANGER: You are very close to or exceeding the limit!";

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header / Top Stats */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-8">WorkLimit Germany Tracker</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
          <div>
            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Used</div>
            <div className="text-5xl font-bold text-slate-800 tracking-tight">
              {usedDays} <span className="text-2xl text-slate-300 font-medium">/ 140 days</span>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-2">Remaining Quota</div>
            <div className="text-5xl font-bold text-indigo-600 tracking-tight">
              {remainingDays} <span className="text-2xl text-indigo-300 font-medium">days</span>
            </div>
          </div>
        </div>

        <ProgressBar used={usedDays} total={140} />

        {/* Status Alert */}
        <div className={`mt-8 flex items-center gap-3 p-4 rounded-xl border ${statusBg} ${statusColor} transition-colors`}>
          <StatusIcon size={24} />
          <span className="font-semibold">{statusText}</span>
        </div>
      </div>

      {/* Add Entry Section */}
      <AddEntry onAdd={addEntry} />

      {/* History Section */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4 px-1">Work History</h2>
        <HistoryTable entries={entries} onDelete={deleteEntry} />
      </div>
    </div>
  );
}
