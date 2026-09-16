import React from 'react';
import { 
  X, 
  GraduationCap, 
  Building2, 
  Mail, 
  Phone, 
  Calendar, 
  Award, 
  Hash, 
  CheckCircle2, 
  Clock, 
  BookOpen,
  DollarSign,
  Edit2
} from 'lucide-react';

export default function StudentDetailModal({
  isOpen,
  onClose,
  student,
  onEdit,
}) {
  if (!isOpen || !student) return null;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Placed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'In Process':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Higher Studies':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 border-b border-slate-800 flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center font-bold text-lg text-blue-300">
              {student.full_name?.charAt(0) || 'S'}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{student.full_name}</h3>
              <p className="text-xs font-mono text-blue-300 mt-0.5">{student.register_number}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details Dossier */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Placement Status</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(student.placement_status)}`}>
              {student.placement_status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Department</span>
              <p className="font-bold text-slate-800 mt-0.5">{student.department}</p>
            </div>
            <div>
              <span className="text-slate-500 font-medium">CGPA</span>
              <p className="font-bold text-blue-700 text-sm mt-0.5">{Number(student.cgpa).toFixed(2)} / 10.00</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center gap-2.5 p-2.5 bg-slate-50/70 rounded-lg border border-slate-100">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 truncate">
                <span className="text-slate-500 text-[11px] block">Email Address</span>
                <span className="font-medium text-slate-800">{student.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-2.5 bg-slate-50/70 rounded-lg border border-slate-100">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-slate-500 text-[11px] block">Contact Mobile</span>
                <span className="font-medium text-slate-800">+91 {student.phone}</span>
              </div>
            </div>
          </div>

          {/* Offer Details */}
          <div className="p-4 bg-gradient-to-br from-blue-50/70 to-indigo-50/40 rounded-xl border border-blue-200/70 text-xs space-y-2">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-600" />
              Recruitment Offer Details
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-slate-500">Recruiter / Drive</span>
                <p className="font-bold text-slate-900 text-sm">{student.company_name || 'N/A'}</p>
              </div>
              <div>
                <span className="text-slate-500">Annual CTC Package</span>
                <p className="font-bold text-emerald-700 text-sm">
                  {student.package_lpa > 0 ? `₹${Number(student.package_lpa).toFixed(2)} LPA` : '0.00 LPA'}
                </p>
              </div>
            </div>
            {student.offer_date && (
              <div className="pt-1 text-[11px] text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Offer Date: {student.offer_date}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onEdit(student);
            }}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Record</span>
          </button>
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-700 hover:bg-slate-200 px-4 py-1.5 rounded-lg border border-slate-300 transition"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
