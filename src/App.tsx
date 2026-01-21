import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import Navbar from './components/shared/Navbar';
import Sidebar from './components/shared/Sidebar';
import OfflineIndicator from './components/shared/OfflineIndicator';
import GeoFenceAlert from './components/maps/GeoFenceAlert';
import Dashboard from './components/dashboard/Dashboard';
import CheckInOut from './components/attendance/CheckInOut';
import AttendanceHistory from './components/attendance/AttendanceHistory';
import ManualEntryForm from './components/attendance/ManualEntryForm';
import MapComponent from './components/maps/MapComponent';
import Profile from './components/user/Profile';
import Settings from './components/user/Settings';

function AppContent() {
  const { state, dispatch } = useApp();
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showGeoAlert, setShowGeoAlert] = useState(false);

  // Simulate geofence alerts
  useEffect(() => {
    const timer = setTimeout(() => {
      if (state.isAuthenticated && state.settings.geoFencing) {
        setShowGeoAlert(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [state.isAuthenticated, state.settings.geoFencing]);

  // Simulate network status
  useEffect(() => {
    const handleOnline = () => dispatch({ type: 'SET_OFFLINE', payload: false });
    const handleOffline = () => dispatch({ type: 'SET_OFFLINE', payload: true });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dispatch]);

  // Auto-dismiss notifications
  useEffect(() => {
    state.notifications.forEach(notification => {
      setTimeout(() => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
      }, 5000);
    });
  }, [state.notifications, dispatch]);

  if (!state.isAuthenticated) {
    return authView === 'login' ? (
      <LoginPage onSwitchToRegister={() => setAuthView('register')} />
    ) : (
      <RegisterPage onSwitchToLogin={() => setAuthView('login')} />
    );
  }

  const renderCurrentView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'check-in-out':
        return <CheckInOut />;
      case 'attendance':
        return <AttendanceHistory />;
      case 'manual-entry':
        return <ManualEntryForm />;
      case 'maps':
        return <MapComponent />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeView={activeView}
        onViewChange={setActiveView}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onToggleSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderCurrentView()}
        </main>
      </div>

      {/* Notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {state.notifications.map((notification) => (
          <div
            key={notification.id}
            className={`max-w-sm p-4 rounded-lg shadow-lg border animate-slide-in ${
              notification.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : notification.type === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            <p className="text-sm font-medium">{notification.message}</p>
          </div>
        ))}
      </div>

      <GeoFenceAlert
        isVisible={showGeoAlert}
        type="enter"
        zoneName="Main Office"
        onDismiss={() => setShowGeoAlert(false)}
      />

      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}