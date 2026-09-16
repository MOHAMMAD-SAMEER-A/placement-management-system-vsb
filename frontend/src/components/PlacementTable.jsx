import React from 'react';
import { 
  Eye, 
  Edit3, 
  Trash2, 
  GraduationCap, 
  Building2, 
  Calendar, 
  Mail, 
  Phone, 
  ArrowUpDown, 
  Sparkles,
  Inbox,
  Plus
} from 'lucide-react';

export default function PlacementTable({
  students,
  loading,
  onView,
  onEdit,
  onDelete,
  onAddNew,
  onResetFilters,
  sortBy,
  onSortToggle,
  currentUser,
}) {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Placed':
        return 'bg-emerald-100/90 text-emerald-800 border-emerald-300 ring-1 ring-emerald-400/20';
      case 'In Process':
        return 'bg-amber-100/90 text-amber-800 border-amber-300 ring-1 ring-amber-400/20';
      case 'Higher Studies':
        return 'bg-purple-100/90 text-purple-800 border-purple-300 ring-1 ring-purple-400/20';
      default:
        return 'bg-rose-100/90 text-rose-800 border-rose-300 ring-1 ring-rose-400/20';
    }
  };

  const getStatusDot = (status) => {
    switch (status) {
      case 'Placed':
        return 'bg-emerald-500';
      case 'In Process':
        return 'bg-amber-500 animate-pulse';
      case 'Higher Studies':
        return 'bg-purple-500';
      default:
        return 'bg-rose-500';
    }
  };

  const getDeptShortCode = (dept) => {
    switch (dept) {
      case 'Computer Science & Engineering': return 'CSE';
      case 'Information Technology': return 'IT';
      case 'Artificial Intelligence & Data Science': return 'AI&DS';
      case 'Electronics & Communication Engineering': return 'ECE';
      case 'Mechanical Engineering': return 'MECH';
      case 'Electrical & Electronics Engineering': return 'EEE';
      default: return 'ENG';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 mb-3 animate-spin">
          <GraduationCap className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-slate-700">Loading placement database records...</p>
        <p className="text-xs text-slate-400 mt-1">Fetching latest real-time updates from server</p>
      </div>
    );
  }

  // Empty State
  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <Inbox className="w-8 h-8 stroke-[1.5]" />
        </div>
        <h3 className="text-base font-bold text-slate-800">No Placement Records Found</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1 mb-6 leading-relaxed">
          There are no students matching your active search filters or the placement register is currently empty.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onResetFilters}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition"
          >
            Clear Search & Filters
          </button>
          <button
            onClick={onAddNew}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add New Placement</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      
      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-slate-200 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">
                  <button
                    onClick={() => onSortToggle('full_name')}
                    className="flex items-center gap-1 hover:text-white transition uppercase"
                  >
                    <span>Student Candidate</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </button>
                </th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-3 text-center">
                  <button
                    onClick={() => onSortToggle('cgpa')}
                    className="flex items-center gap-1 hover:text-white transition uppercase mx-auto"
                  >
                    <span>CGPA</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">
                  <button
                    onClick={() => onSortToggle('package_lpa')}
                    className="flex items-center gap-1 hover:text-white transition uppercase"
                  >
                    <span>Recruiter & Package</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-center">Offer Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {students.map((student) => {
                const isPlaced = student.placement_status === 'Placed';
                return (
                  <tr
                    key={student.id}
                    className="hover:bg-blue-50/40 transition duration-150 group"
                  >
                    {/* Student Info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                          {student.full_name?.charAt(0) || 'S'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 leading-tight group-hover:text-blue-700 transition">
                            {student.full_name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-[11px] text-slate-500 font-semibold bg-slate-100 px-1.5 py-0.2 rounded">
                              {student.register_number}
                            </span>
                            <span className="text-[11px] text-slate-400 truncate max-w-[140px]" title={student.email}>
                              {student.email}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Department */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-800 text-xs">
                          {student.department}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          {getDeptShortCode(student.department)}
                        </span>
                      </div>
                    </td>

                    {/* CGPA */}
                    <td className="py-3.5 px-3 text-center">
                      <span className="inline-block font-extrabold text-blue-900 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-lg text-xs font-mono">
                        {Number(student.cgpa).toFixed(2)}
                      </span>
                    </td>

                    {/* Placement Status */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadge(student.placement_status)}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${getStatusDot(student.placement_status)}`} />
                        {student.placement_status}
                      </span>
                    </td>

                    {/* Company & Package */}
                    <td className="py-3.5 px-4">
                      {isPlaced ? (
                        <div>
                          <p className="font-bold text-slate-900 text-xs flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            {student.company_name}
                          </p>
                          <p className="text-xs font-black text-emerald-700 mt-0.5">
                            ₹{Number(student.package_lpa).toFixed(2)} LPA
                          </p>
                        </div>
                      ) : student.placement_status === 'In Process' && student.company_name && student.company_name !== 'N/A' ? (
                        <div>
                          <p className="font-semibold text-slate-800 text-xs flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            {student.company_name}
                          </p>
                          <p className="text-[11px] text-amber-700 font-medium">
                            Expected: ~{Number(student.package_lpa || 0).toFixed(2)} LPA
                          </p>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs font-medium italic">
                          {student.placement_status === 'Higher Studies' ? 'Academic Pursuit' : '—'}
                        </span>
                      )}
                    </td>

                    {/* Offer Date */}
                    <td className="py-3.5 px-4 text-center text-xs text-slate-600">
                      {student.offer_date ? (
                        <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-slate-700">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{student.offer_date}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[11px]">—</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onView(student)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="View Student Dossier"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEdit(student)}
                          className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                          title="Edit Placement Record"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(student)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="Delete Placement Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Responsive Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {students.map((student) => {
          const isPlaced = student.placement_status === 'Placed';
          return (
            <div
              key={student.id}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {student.full_name?.charAt(0) || 'S'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight">{student.full_name}</h4>
                    <p className="font-mono text-xs text-slate-500 font-medium">{student.register_number}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadge(student.placement_status)}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${getStatusDot(student.placement_status)}`} />
                  {student.placement_status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg text-xs border border-slate-100">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Department</span>
                  <span className="font-semibold text-slate-800">{getDeptShortCode(student.department)}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">CGPA</span>
                  <span className="font-bold text-blue-700">{Number(student.cgpa).toFixed(2)}</span>
                </div>
                {isPlaced && (
                  <>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Company</span>
                      <span className="font-bold text-slate-900 truncate block">{student.company_name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Package</span>
                      <span className="font-bold text-emerald-700">₹{Number(student.package_lpa).toFixed(2)} LPA</span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-400 text-[11px]">
                  {student.offer_date ? `Offer: ${student.offer_date}` : student.email}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onView(student)}
                    className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-md"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onEdit(student)}
                    className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-md"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(student)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
