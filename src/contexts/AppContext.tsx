import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AttendanceRecord {
  id: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  type: 'office' | 'remote' | 'manual';
  totalHours?: number;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentLocation: { lat: number; lng: number } | null;
  attendanceRecords: AttendanceRecord[];
  isCheckedIn: boolean;
  currentSession: AttendanceRecord | null;
  isOffline: boolean;
  notifications: Array<{ id: string; message: string; type: 'success' | 'warning' | 'error' }>;
  settings: {
    theme: 'light' | 'dark';
    notifications: boolean;
    geoFencing: boolean;
  };
}

type AppAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOCATION'; payload: { lat: number; lng: number } }
  | { type: 'CHECK_IN'; payload: AttendanceRecord }
  | { type: 'CHECK_OUT'; payload: { time: string; location: { lat: number; lng: number; address: string } } }
  | { type: 'ADD_ATTENDANCE'; payload: AttendanceRecord }
  | { type: 'SET_OFFLINE'; payload: boolean }
  | { type: 'ADD_NOTIFICATION'; payload: { message: string; type: 'success' | 'warning' | 'error' } }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppState['settings']> };

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  currentLocation: null,
  attendanceRecords: [
    {
      id: '1',
      date: '2025-01-08',
      checkInTime: '09:00',
      checkOutTime: '17:30',
      location: { lat: 40.7128, lng: -74.0060, address: 'New York Office' },
      type: 'office',
      totalHours: 8.5
    },
    {
      id: '2',
      date: '2025-01-07',
      checkInTime: '09:15',
      checkOutTime: '17:45',
      location: { lat: 40.7128, lng: -74.0060, address: 'New York Office' },
      type: 'office',
      totalHours: 8.5
    },
    {
      id: '3',
      date: '2025-01-06',
      checkInTime: '09:30',
      checkOutTime: '18:00',
      location: { lat: 40.7489, lng: -73.9857, address: 'Home Office' },
      type: 'remote',
      totalHours: 8.5
    }
  ],
  isCheckedIn: false,
  currentSession: null,
  isOffline: false,
  notifications: [],
  settings: {
    theme: 'light',
    notifications: true,
    geoFencing: true
  }
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isCheckedIn: false,
        currentSession: null
      };
    case 'SET_LOCATION':
      return {
        ...state,
        currentLocation: action.payload
      };
    case 'CHECK_IN':
      return {
        ...state,
        isCheckedIn: true,
        currentSession: action.payload
      };
    case 'CHECK_OUT':
      if (state.currentSession) {
        const updatedSession = {
          ...state.currentSession,
          checkOutTime: action.payload.time,
          totalHours: calculateHours(state.currentSession.checkInTime, action.payload.time)
        };
        return {
          ...state,
          isCheckedIn: false,
          currentSession: null,
          attendanceRecords: [updatedSession, ...state.attendanceRecords]
        };
      }
      return state;
    case 'ADD_ATTENDANCE':
      return {
        ...state,
        attendanceRecords: [action.payload, ...state.attendanceRecords]
      };
    case 'SET_OFFLINE':
      return {
        ...state,
        isOffline: action.payload
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          ...state.notifications,
          { id: Date.now().toString(), ...action.payload }
        ]
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      };
    default:
      return state;
  }
}

function calculateHours(checkIn: string, checkOut: string): number {
  const checkInTime = new Date(`2000-01-01 ${checkIn}`);
  const checkOutTime = new Date(`2000-01-01 ${checkOut}`);
  return (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}