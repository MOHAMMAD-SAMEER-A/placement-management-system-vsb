import React from 'react';
import { 
  GraduationCap, 
  Plus, 
  UserCheck, 
  Shield, 
  Download, 
  LogOut, 
  LogIn, 
  RefreshCw,
  Sparkles,
  Building2
} from 'lucide-react';

export default function Navbar({ 
  currentUser, 
  onOpenAddModal, 
  onOpenLoginModal, 
  onLogout, 
  onExportCSV,
  onRefreshData,
  isRefreshing,
  isOnline 
}) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-lg text-white">
      {/* Institutional Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* College & Portal Identity */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/30 shrink-0">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                V.S.B. Engineering College
              </span>
              <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                isOnline ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                {isOnline ? 'API Connected' : 'Offline'}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2 mt-0.5">
              Placement Management System
              <span className="text-blue-400 text-xs font-semibold px-1.5 py-0.5 bg-blue-950 rounded border border-blue-800">PMS v1.0</span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              Training & Placement Cell • Career Guidance and Placement Automation
            </p>
          </div>
        </div>

        {/* Action Controls & User Role */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          
          {/* Refresh Data */}
          <button
            onClick={onRefreshData}
            disabled={isRefreshing}
            className="p-2 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
            title="Refresh Placement Records"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
          </button>

          {/* Export Report */}
          <button
            onClick={onExportCSV}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg border border-slate-700 transition shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Export</span> CSV
          </button>

          {/* User Role Badge & Auth */}
          {currentUser ? (
            <div className="flex items-center gap-2 bg-slate-800/90 pl-3 pr-2 py-1.5 rounded-lg border border-slate-700">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-200 leading-none">{currentUser.name}</p>
                  <p className="text-[10px] text-blue-400 font-medium leading-tight">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="ml-1 p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-700/50 rounded transition"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg border border-slate-700 transition"
            >
              <LogIn className="w-3.5 h-3.5 text-blue-400" />
              <span>Admin Login</span>
            </button>
          )}

          {/* Add New Placement (Primary CTA) */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg shadow-md shadow-blue-600/30 border border-blue-400/30 transition transform active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add New Placement</span>
          </button>

        </div>

      </div>
    </header>
  );
}
