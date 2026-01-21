import React, { useState } from 'react';
import { User, Mail, Phone, Calendar, Clock, MapPin, Edit3, Save, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

export default function Profile() {
  const { state, dispatch } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: state.user?.name || '',
    email: state.user?.email || '',
    phone: '+1 (555) 123-4567',
    department: 'Engineering',
    position: state.user?.role || '',
    startDate: '2023-01-15'
  });

  const handleSave = () => {
    // Simulate API call
    dispatch({
      type: 'LOGIN',
      payload: {
        ...state.user!,
        name: profileData.name,
        email: profileData.email,
        role: profileData.position
      }
    });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { message: 'Profile updated successfully!', type: 'success' }
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData({
      name: state.user?.name || '',
      email: state.user?.email || '',
      phone: '+1 (555) 123-4567',
      department: 'Engineering',
      position: state.user?.role || '',
      startDate: '2023-01-15'
    });
    setIsEditing(false);
  };

  const totalHours = state.attendanceRecords.reduce((sum, record) => sum + (record.totalHours || 0), 0);
  const averageHours = state.attendanceRecords.length > 0 ? totalHours / state.attendanceRecords.length : 0;
  const currentMonthRecords = state.attendanceRecords.filter(record => {
    const recordDate = new Date(record.date);
    const now = new Date();
    return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600">Manage your personal information and view attendance summary</p>
        </div>
        {!isEditing ? (
          <Button
            variant="secondary"
            icon={Edit3}
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="success"
              icon={Save}
              onClick={handleSave}
              size="sm"
            >
              Save
            </Button>
            <Button
              variant="secondary"
              icon={X}
              onClick={handleCancel}
              size="sm"
            >
              Cancel
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{state.user?.name}</h2>
                <p className="text-gray-600">{state.user?.role}</p>
                <p className="text-sm text-gray-500">{state.user?.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                {isEditing ? (
                  <select
                    value={profileData.department}
                    onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">Human Resources</option>
                    <option value="Finance">Finance</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{profileData.department}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.position}
                    onChange={(e) => setProfileData({ ...profileData, position: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.position}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <p className="text-gray-900">{new Date(profileData.startDate).toLocaleDateString()}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Attendance Summary */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">Total Hours</span>
                </div>
                <span className="font-semibold text-gray-900">{totalHours.toFixed(1)}h</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">Total Days</span>
                </div>
                <span className="font-semibold text-gray-900">{state.attendanceRecords.length}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-gray-600">Avg Hours/Day</span>
                </div>
                <span className="font-semibold text-gray-900">{averageHours.toFixed(1)}h</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span className="text-sm text-gray-600">This Month</span>
                </div>
                <span className="font-semibold text-gray-900">{currentMonthRecords.length} days</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-600 font-medium">Most Productive Day</p>
                <p className="text-lg font-semibold text-blue-900">Monday</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-green-600 font-medium">Preferred Location</p>
                <p className="text-lg font-semibold text-green-900">Office</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-sm text-purple-600 font-medium">Streak</p>
                <p className="text-lg font-semibold text-purple-900">5 days</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}