import React from 'react';
import { BarChart3, TrendingUp, CheckCircle, PieChart } from 'lucide-react';

export default function DepartmentSummaryChart({ departmentStats = [] }) {
  if (!departmentStats || departmentStats.length === 0) return null;

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">Department Placement Performance</h3>
            <p className="text-xs text-slate-400">Placement conversion rate across academic disciplines</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
        {departmentStats.map((item) => {
          const pct = item.percentage || 0;
          return (
            <div
              key={item.department}
              className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-2 hover:bg-slate-100/80 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 line-clamp-1" title={item.department}>
                  {item.department}
                </span>
                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                  pct >= 75 ? 'bg-emerald-100 text-emerald-800' :
                  pct >= 50 ? 'bg-blue-100 text-blue-800' :
                  pct > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                }`}>
                  {pct}%
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    pct >= 75 ? 'bg-emerald-500' :
                    pct >= 50 ? 'bg-blue-500' :
                    pct > 0 ? 'bg-amber-500' : 'bg-slate-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                <span>Placed: <strong className="text-slate-800">{item.placed}</strong> / {item.total}</span>
                <span>{item.total > 0 ? `${item.total} Enrolled` : 'No data'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
