import React from 'react';
import { WifiOff, Wifi, RefreshCw } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function OfflineIndicator() {
  const { state } = useApp();

  if (!state.isOffline) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-amber-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50">
      <WifiOff className="w-5 h-5" />
      <div>
        <p className="font-medium">You're offline</p>
        <p className="text-xs opacity-90">Data will sync when connection is restored</p>
      </div>
      <div className="animate-spin">
        <RefreshCw className="w-4 h-4" />
      </div>
    </div>
  );
}