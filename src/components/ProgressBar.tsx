import { clsx } from 'clsx';
import { getRiskLevel } from '../utils/calculations';

interface ProgressBarProps {
  used: number;
  total?: number;
}

export function ProgressBar({ used, total = 140 }: ProgressBarProps) {
  const percentage = Math.min((used / total) * 100, 100);
  const risk = getRiskLevel(used);

  const colors = {
    green: "bg-emerald-500",
    yellow: "bg-amber-400",
    red: "bg-rose-500",
  };

  return (
    <div className="w-full">
      <div className="flex justify-between mb-2 text-sm font-medium">
        <span className="text-slate-700">Usage Progress</span>
        <span className="text-slate-900 font-semibold">{used} / {total} days ({Math.round(percentage)}%)</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden shadow-inner">
        <div
          className={clsx("h-4 rounded-full transition-all duration-700 ease-out", colors[risk])}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
