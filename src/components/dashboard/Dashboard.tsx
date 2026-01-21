import React from 'react';
import { Clock, MapPin, Calendar, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

export default function Dashboard() {
  const { state } = useApp();

  const todayHours = state.currentSession ? 
    calculateCurrentHours(state.currentSession.checkInTime) : 
    (state.attendanceRecords[0]?.totalHours || 0);

  const weekHours = state.attendanceRecords
    .filter(record => isCurrentWeek(record.date))
    .reduce((total, record) => total + (record.totalHours || 0), 0);

  const monthHours = state.attendanceRecords
    .filter(record => isCurrentMonth(record.date))
    .reduce((total, record) => total + (record.totalHours || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {state.user?.name}</p>
        </div>
        <div className="flex items-center gap-2">
          {state.isCheckedIn ? (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Checked In</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-gray-500">
              <XCircle className="w-5 h-5" />
              <span className="font-medium">Not Checked In</span>
            </div>
          )}
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{todayHours.toFixed(1)}h</p>
              <p className="text-sm text-gray-600">Today</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{weekHours.toFixed(1)}h</p>
              <p className="text-sm text-gray-600">This Week</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{monthHours.toFixed(1)}h</p>
              <p className="text-sm text-gray-600">This Month</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {state.attendanceRecords.filter(r => r.type === 'office').length}
              </p>
              <p className="text-sm text-gray-600">Office Days</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Current Session */}
      {state.isCheckedIn && state.currentSession && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Current Session</h3>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
              Active
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Check-in Time</p>
              <p className="text-lg font-semibold text-gray-900">{state.currentSession.checkInTime}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Duration</p>
              <p className="text-lg font-semibold text-gray-900">
                {calculateCurrentHours(state.currentSession.checkInTime).toFixed(1)} hours
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Location</p>
              <p className="text-lg font-semibold text-gray-900">{state.currentSession.location.address}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {state.attendanceRecords.slice(0, 5).map((record) => (
            <div key={record.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  record.type === 'office' ? 'bg-blue-500' : 
                  record.type === 'remote' ? 'bg-green-500' : 'bg-amber-500'
                }`} />
                <div>
                  <p className="font-medium text-gray-900">{record.date}</p>
                  <p className="text-sm text-gray-600">{record.location.address}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{record.totalHours?.toFixed(1)}h</p>
                <p className="text-sm text-gray-600">{record.checkInTime} - {record.checkOutTime}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function calculateCurrentHours(checkInTime: string): number {
  const checkIn = new Date(`2000-01-01 ${checkInTime}`);
  const now = new Date();
  const currentTime = new Date(`2000-01-01 ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`);
  return (currentTime.getTime() - checkIn.getTime()) / (1000 * 60 * 60);
}

function isCurrentWeek(dateStr: string): boolean {
  const date = new Date(dateStr);
  const now = new Date();
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
  return date >= startOfWeek;
}

function isCurrentMonth(dateStr: string): boolean {
  const date = new Date(dateStr);
  const now = new Date();
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}