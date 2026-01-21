import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Navigation, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

export default function CheckInOut() {
  const { state, dispatch } = useApp();
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  const getCurrentLocation = () => {
    setGettingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          // Mock reverse geocoding
          const address = await mockReverseGeocode(latitude, longitude);
          
          const locationData = {
            lat: latitude,
            lng: longitude,
            address
          };
          
          setLocation(locationData);
          dispatch({ type: 'SET_LOCATION', payload: { lat: latitude, lng: longitude } });
          setGettingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Use default location for demo
          const defaultLocation = {
            lat: 40.7128,
            lng: -74.0060,
            address: 'New York Office'
          };
          setLocation(defaultLocation);
          setGettingLocation(false);
          dispatch({
            type: 'ADD_NOTIFICATION',
            payload: { message: 'Using default location - please enable location services', type: 'warning' }
          });
        }
      );
    } else {
      setGettingLocation(false);
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Geolocation is not supported by this browser', type: 'error' }
      });
    }
  };

  const handleCheckIn = async () => {
    if (!location) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Please get your location first', type: 'warning' }
      });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const attendanceRecord = {
        id: Date.now().toString(),
        date: now.toISOString().split('T')[0],
        checkInTime: timeString,
        location: location,
        type: isWithinOfficeRadius(location.lat, location.lng) ? 'office' : 'remote'
      };

      dispatch({ type: 'CHECK_IN', payload: attendanceRecord as any });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Successfully checked in!', type: 'success' }
      });
      setLoading(false);
    }, 1000);
  };

  const handleCheckOut = async () => {
    if (!location) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Please get your location first', type: 'warning' }
      });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      dispatch({ 
        type: 'CHECK_OUT', 
        payload: { 
          time: timeString, 
          location: { lat: location.lat, lng: location.lng, address: location.address }
        } 
      });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Successfully checked out!', type: 'success' }
      });
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Check In/Out</h1>
        <p className="text-gray-600">Manage your attendance with location tracking</p>
      </div>

      {/* Status Card */}
      <Card>
        <div className="text-center">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
            state.isCheckedIn ? 'bg-green-100' : 'bg-gray-100'
          }`}>
            {state.isCheckedIn ? (
              <CheckCircle className="w-8 h-8 text-green-600" />
            ) : (
              <XCircle className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {state.isCheckedIn ? 'You are checked in' : 'You are not checked in'}
          </h2>
          {state.currentSession && (
            <p className="text-gray-600">
              Since {state.currentSession.checkInTime} at {state.currentSession.location.address}
            </p>
          )}
        </div>
      </Card>

      {/* Location Card */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Current Location</h3>
          <Button
            variant="secondary"
            size="sm"
            icon={Navigation}
            onClick={getCurrentLocation}
            loading={gettingLocation}
          >
            Get Location
          </Button>
        </div>
        
        {location ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <span className="text-gray-900">{location.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center">
                <div className={`w-3 h-3 rounded-full ${
                  isWithinOfficeRadius(location.lat, location.lng) ? 'bg-green-500' : 'bg-amber-500'
                }`} />
              </div>
              <span className="text-gray-900">
                {isWithinOfficeRadius(location.lat, location.lng) ? 'Office Location' : 'Remote Location'}
              </span>
            </div>
            <div className="text-sm text-gray-500">
              Coordinates: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>Click "Get Location" to retrieve your current position</p>
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        {!state.isCheckedIn ? (
          <Button
            variant="success"
            size="lg"
            icon={Clock}
            onClick={handleCheckIn}
            loading={loading}
            disabled={!location}
            className="flex-1"
          >
            Check In
          </Button>
        ) : (
          <Button
            variant="error"
            size="lg"
            icon={Clock}
            onClick={handleCheckOut}
            loading={loading}
            disabled={!location}
            className="flex-1"
          >
            Check Out
          </Button>
        )}
      </div>

      {/* Current Session Info */}
      {state.currentSession && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Session</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Check-in Time</p>
              <p className="text-lg font-semibold text-gray-900">{state.currentSession.checkInTime}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Location Type</p>
              <p className="text-lg font-semibold text-gray-900 capitalize">{state.currentSession.type}</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

async function mockReverseGeocode(lat: number, lng: number): Promise<string> {
  // Mock function to simulate reverse geocoding
  const addresses = [
    'New York Office - 123 Business Ave',
    'Remote Location - Home Office',
    'Client Site - Downtown',
    'Co-working Space - Tech Hub'
  ];
  
  // Simple logic based on coordinates
  if (Math.abs(lat - 40.7128) < 0.01 && Math.abs(lng - (-74.0060)) < 0.01) {
    return addresses[0];
  }
  
  return addresses[Math.floor(Math.random() * addresses.length)];
}

function isWithinOfficeRadius(lat: number, lng: number): boolean {
  // Mock office location (New York coordinates)
  const officeLat = 40.7128;
  const officeLng = -74.0060;
  const radius = 0.01; // Approximately 1km
  
  const distance = Math.sqrt(
    Math.pow(lat - officeLat, 2) + Math.pow(lng - officeLng, 2)
  );
  
  return distance <= radius;
}