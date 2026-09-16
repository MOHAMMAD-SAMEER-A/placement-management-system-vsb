import React from 'react';
import { AlertTriangle, Trash2, X, Loader2 } from 'lucide-react';

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  student,
  isDeleting,
}) {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-rose-50 border-b border-rose-100 p-5 flex items-start gap-4">
          <div className="p-3 bg-rose-100 rounded-xl text-rose-600 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-rose-950">Confirm Record Deletion</h3>
            <p className="text-xs text-rose-700 mt-0.5">
              This action cannot be undone.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Are you sure you want to delete the placement record for{' '}
            <strong className="text-slate-900 font-bold">{student.full_name}</strong>{' '}
            (<span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{student.register_number}</span>)?
          </p>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5 text-slate-600">
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Department:</span>
              <span className="font-medium text-slate-800">{student.department}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">CGPA:</span>
              <span className="font-medium text-slate-800">{student.cgpa}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Status:</span>
              <span className="font-medium text-slate-800">{student.placement_status}</span>
            </div>
            {student.company_name && student.company_name !== 'N/A' && (
              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">Company:</span>
                <span className="font-medium text-slate-800">{student.company_name} ({student.package_lpa} LPA)</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200/60 rounded-lg border border-slate-300 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(student.id)}
            disabled={isDeleting}
            className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 rounded-lg shadow-sm transition"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Confirm Delete</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
