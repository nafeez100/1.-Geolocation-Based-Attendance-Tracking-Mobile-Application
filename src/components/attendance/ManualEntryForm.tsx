import React, { useState } from 'react';
import { Clock, MapPin, Calendar, FileText } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

export default function ManualEntryForm() {
  const { dispatch } = useApp();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    checkInTime: '',
    checkOutTime: '',
    location: '',
    reason: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.checkInTime || !formData.location || !formData.reason) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Please fill in all required fields', type: 'error' }
      });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const totalHours = formData.checkOutTime ? 
        calculateHours(formData.checkInTime, formData.checkOutTime) : undefined;
      
      const attendanceRecord = {
        id: Date.now().toString(),
        date: formData.date,
        checkInTime: formData.checkInTime,
        checkOutTime: formData.checkOutTime || undefined,
        location: {
          lat: 0,
          lng: 0,
          address: formData.location
        },
        type: 'manual' as const,
        totalHours,
        notes: formData.notes
      };

      dispatch({ type: 'ADD_ATTENDANCE', payload: attendanceRecord });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { message: 'Manual entry added successfully!', type: 'success' }
      });
      
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        checkInTime: '',
        checkOutTime: '',
        location: '',
        reason: '',
        notes: ''
      });
      
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manual Entry</h1>
        <p className="text-gray-600">Add attendance records for off-site work or missed check-ins</p>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-6">
          <FileText className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Add Attendance Record</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Manual Entry <span className="text-red-500">*</span>
              </label>
              <select
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a reason</option>
                <option value="forgot-checkin">Forgot to check in</option>
                <option value="forgot-checkout">Forgot to check out</option>
                <option value="technical-issue">Technical issue</option>
                <option value="client-site">Working at client site</option>
                <option value="field-work">Field work</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in Time <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                <input
                  type="time"
                  name="checkInTime"
                  value={formData.checkInTime}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-out Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
                <input
                  type="time"
                  name="checkOutTime"
                  value={formData.checkOutTime}
                  onChange={handleChange}
                  min={formData.checkInTime}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location/Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter work location or address"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Any additional details about this work session..."
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>

          {formData.checkInTime && formData.checkOutTime && (
            <Card className="bg-blue-50">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Calculated Working Hours</p>
                <p className="text-2xl font-bold text-blue-600">
                  {calculateHours(formData.checkInTime, formData.checkOutTime).toFixed(2)} hours
                </p>
              </div>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="flex-1"
            >
              Add Attendance Record
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => setFormData({
                date: new Date().toISOString().split('T')[0],
                checkInTime: '',
                checkOutTime: '',
                location: '',
                reason: '',
                notes: ''
              })}
              className="flex-1"
            >
              Clear Form
            </Button>
          </div>
        </form>
      </Card>

      {/* Guidelines */}
      <Card className="bg-amber-50">
        <h3 className="text-lg font-semibold text-amber-900 mb-3">Manual Entry Guidelines</h3>
        <ul className="space-y-2 text-sm text-amber-800">
          <li>• Use manual entries only when automatic check-in/out fails</li>
          <li>• Provide accurate times and locations for audit purposes</li>
          <li>• Include detailed notes explaining the reason for manual entry</li>
          <li>• Manual entries may require supervisor approval</li>
          <li>• All entries are logged and subject to verification</li>
        </ul>
      </Card>
    </div>
  );
}

function calculateHours(checkIn: string, checkOut: string): number {
  const checkInTime = new Date(`2000-01-01 ${checkIn}`);
  const checkOutTime = new Date(`2000-01-01 ${checkOut}`);
  return (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
}