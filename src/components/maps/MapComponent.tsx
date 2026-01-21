import React from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';
import Card from '../shared/Card';

export default function MapComponent() {
  // Mock map data
  const locations = [
    { id: 1, name: 'Main Office', lat: 40.7128, lng: -74.0060, type: 'office', active: true },
    { id: 2, name: 'Branch Office', lat: 40.7589, lng: -73.9851, type: 'office', active: false },
    { id: 3, name: 'Current Location', lat: 40.7505, lng: -73.9934, type: 'current', active: true }
  ];

  const geofences = [
    { id: 1, name: 'Main Office Zone', radius: 100, center: { lat: 40.7128, lng: -74.0060 } },
    { id: 2, name: 'Branch Office Zone', radius: 150, center: { lat: 40.7589, lng: -73.9851 } }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Location & Maps</h1>
        <p className="text-gray-600">View office locations and geofenced work zones</p>
      </div>

      {/* Mock Map Display */}
      <Card>
        <div className="relative">
          <div className="bg-gradient-to-br from-blue-100 to-green-100 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Map</h3>
              <p className="text-gray-600 mb-4">Google Maps integration would display here</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Office Locations</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Current Position</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">Geofenced Areas</span>
              </div>
            </div>
          </div>
          
          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:shadow-lg transition-shadow">
              <Navigation className="w-5 h-5 text-gray-600" />
            </button>
            <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:shadow-lg transition-shadow">
              <Zap className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </Card>

      {/* Location List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Office Locations</h3>
          <div className="space-y-3">
            {locations.filter(loc => loc.type === 'office').map((location) => (
              <div key={location.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${location.active ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <div>
                    <p className="font-medium text-gray-900">{location.name}</p>
                    <p className="text-sm text-gray-600">
                      {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Geofenced Zones</h3>
          <div className="space-y-3">
            {geofences.map((zone) => (
              <div key={zone.id} className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <div>
                    <p className="font-medium text-gray-900">{zone.name}</p>
                    <p className="text-sm text-gray-600">Radius: {zone.radius}m</p>
                  </div>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-600" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Map Legend */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full" />
            <span className="text-sm text-gray-700">Office Location</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full" />
            <span className="text-sm text-gray-700">Current Position</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded-full" />
            <span className="text-sm text-gray-700">Geofence Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded-full" />
            <span className="text-sm text-gray-700">Alert Zone</span>
          </div>
        </div>
      </Card>
    </div>
  );
}