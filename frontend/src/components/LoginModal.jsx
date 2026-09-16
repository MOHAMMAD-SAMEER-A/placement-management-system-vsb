import React, { useState } from 'react';
import { X, Lock, Shield, User, Key, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function LoginModal({
  isOpen,
  onClose,
  onLogin,
  isLoggingIn,
  errorMessage,
}) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('vsb@placement2026');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ username, password });
  };

  const handleFillCredentials = (user, pass) => {
    setUsername(user);
    setPassword(pass);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600/30 rounded-xl border border-blue-500/40 text-blue-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Portal Access Authentication</h3>
              <p className="text-xs text-slate-400">V.S.B. Placement Cell Security</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Fill Buttons */}
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-2">
            Quick Demo Login Toggles:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillCredentials('admin', 'vsb@placement2026')}
              className="p-2 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-400 rounded-lg text-left transition shadow-xs"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900">
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                TPO Admin
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">admin</p>
            </button>

            <button
              type="button"
              onClick={() => handleFillCredentials('coordinator', 'vsb@coord2026')}
              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-400 rounded-lg text-left transition shadow-xs"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                <User className="w-3.5 h-3.5 text-indigo-600" />
                Coordinator
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">coordinator</p>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg shadow-md transition"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Authenticate & Enter</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
