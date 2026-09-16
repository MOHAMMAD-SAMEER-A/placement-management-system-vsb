import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
  };

  const borderColors = {
    success: 'border-emerald-500/30 bg-emerald-50/90 text-emerald-900',
    error: 'border-rose-500/30 bg-rose-50/90 text-rose-900',
    info: 'border-blue-500/30 bg-blue-50/90 text-blue-900',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in max-w-md w-full shadow-2xl rounded-xl border backdrop-blur-md transition-all">
      <div className={`p-4 rounded-xl flex items-start gap-3 border ${borderColors[toast.type] || borderColors.info}`}>
        {icons[toast.type] || icons.info}
        <div className="flex-1 text-sm">
          <p className="font-semibold">{toast.title || (toast.type === 'error' ? 'Action Failed' : 'Success')}</p>
          <p className="mt-0.5 opacity-90 text-xs leading-relaxed">{toast.message}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-md opacity-70 hover:opacity-100 hover:bg-black/5 transition"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
