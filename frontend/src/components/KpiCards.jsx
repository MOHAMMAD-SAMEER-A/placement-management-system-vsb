import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Award,
  Sparkles
} from 'lucide-react';

export default function KpiCards({ statistics, loading }) {
  const stats = statistics || {
    total_students: 0,
    total_placed: 0,
    total_in_process: 0,
    total_unplaced: 0,
    total_higher_studies: 0,
    placement_percentage: 0,
    average_package_lpa: 0,
    highest_package_lpa: 0,
  };

  const cards = [
    {
      title: 'Total Registered',
      value: stats.total_students,
      unit: 'Candidates',
      subtext: 'Academic Year 2026 Batch',
      icon: <Users className="w-5 h-5 text-blue-600" />,
      bgGradient: 'from-blue-50 to-indigo-50/50',
      borderColor: 'border-blue-200/80',
      iconBg: 'bg-blue-100/80',
    },
    {
      title: 'Total Placed',
      value: stats.total_placed,
      unit: `${stats.placement_percentage}% Success`,
      subtext: `${stats.total_placed} of ${stats.total_students} students placed`,
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      bgGradient: 'from-emerald-50 to-teal-50/50',
      borderColor: 'border-emerald-200/80',
      iconBg: 'bg-emerald-100/80',
      progressBar: stats.placement_percentage,
    },
    {
      title: 'In-Process Drives',
      value: stats.total_in_process,
      unit: 'Evaluations',
      subtext: `${stats.total_unplaced} unplaced / pending`,
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      bgGradient: 'from-amber-50 to-orange-50/50',
      borderColor: 'border-amber-200/80',
      iconBg: 'bg-amber-100/80',
    },
    {
      title: 'Average CTC',
      value: `₹${Number(stats.average_package_lpa || 0).toFixed(2)}`,
      unit: 'LPA',
      subtext: 'Mean compensation offered',
      icon: <TrendingUp className="w-5 h-5 text-purple-600" />,
      bgGradient: 'from-purple-50 to-pink-50/50',
      borderColor: 'border-purple-200/80',
      iconBg: 'bg-purple-100/80',
    },
    {
      title: 'Highest CTC',
      value: `₹${Number(stats.highest_package_lpa || 0).toFixed(2)}`,
      unit: 'LPA',
      subtext: 'Top tier marquee offer',
      icon: <Award className="w-5 h-5 text-rose-600" />,
      bgGradient: 'from-rose-50 to-orange-50/50',
      borderColor: 'border-rose-200/80',
      iconBg: 'bg-rose-100/80',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`relative bg-gradient-to-br ${card.bgGradient} bg-white p-4 rounded-xl border ${card.borderColor} shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2 rounded-lg ${card.iconBg}`}>
                {card.icon}
              </div>
            </div>

            <div className="mt-2 flex items-baseline gap-1.5">
              {loading ? (
                <div className="h-7 w-16 bg-slate-200 animate-pulse rounded my-1" />
              ) : (
                <span className="text-2xl font-black text-slate-900 tracking-tight">
                  {card.value}
                </span>
              )}
              <span className="text-xs font-semibold text-slate-500">
                {card.unit}
              </span>
            </div>
          </div>

          {card.progressBar !== undefined && (
            <div className="mt-2.5">
              <div className="w-full bg-emerald-200/60 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, card.progressBar))}%` }}
                />
              </div>
            </div>
          )}

          <p className="mt-2 text-[11px] text-slate-500 font-medium">
            {card.subtext}
          </p>
        </div>
      ))}
    </div>
  );
}
