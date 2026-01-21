import React from 'react';
import { MapPin, AlertTriangle, CheckCircle, X } from 'lucide-react';

interface GeoFenceAlertProps {
  isVisible: boolean;
  type: 'enter' | 'exit';
  zoneName: string;
  onDismiss: () => void;
}

export default function GeoFenceAlert({ isVisible, type, zoneName, onDismiss }: GeoFenceAlertProps) {
  if (!isVisible) return null;

  const isEntering = type === 'enter';
  const bgColor = isEntering ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200';
  const iconColor = isEntering ? 'text-green-600' : 'text-amber-600';
  const textColor = isEntering ? 'text-green-800' : 'text-amber-800';

  return (
    <div className={`fixed top-20 right-4 max-w-sm p-4 rounded-lg border shadow-lg z-50 ${bgColor} animate-slide-in`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          {isEntering ? (
            <CheckCircle className={`w-6 h-6 ${iconColor}`} />
          ) : (
            <AlertTriangle className={`w-6 h-6 ${iconColor}`} />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className={`w-4 h-4 ${iconColor}`} />
            <p className={`font-medium ${textColor}`}>
              {isEntering ? 'Entered Work Zone' : 'Exited Work Zone'}
            </p>
          </div>
          <p className={`text-sm ${textColor} opacity-90`}>
            You have {isEntering ? 'entered' : 'left'} the <strong>{zoneName}</strong> geofenced area
          </p>
          <p className={`text-xs ${textColor} opacity-75 mt-1`}>
            {isEntering 
              ? 'Automatic check-in is now available' 
              : 'Remember to check out if you\'re done working'
            }
          </p>
        </div>
        
        <button
          onClick={onDismiss}
          className={`flex-shrink-0 p-1 rounded-full hover:bg-white/50 transition-colors ${textColor}`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}