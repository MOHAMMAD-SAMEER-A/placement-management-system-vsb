import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';

export default function OfflineBanner({ onRetry, isChecking }) {
  return (
    <div className="bg-rose-600 text-white px-4 py-2.5 shadow-md flex items-center justify-between text-sm sticky top-0 z-40 animate-fade-in">
      <div className="flex items-center gap-2 max-w-5xl mx-auto w-full justify-between">
        <div className="flex items-center gap-2">
          <WifiOff className="w-4 h-4 text-rose-200 animate-pulse" />
          <span className="font-medium">
            Backend API is currently offline. Please check server connectivity.
          </span>
        </div>
        <button
          onClick={onRetry}
          disabled={isChecking}
          className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1 rounded-md transition font-medium disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
          {isChecking ? 'Reconnecting...' : 'Retry Connection'}
        </button>
      </div>
    </div>
  );
}
