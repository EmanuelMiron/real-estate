import React from 'react';
import { Property } from '../../types/property';

interface TimeSlot {
  id: string;
  time: Date;
  duration: number;
  agentId: string;
  available: boolean;
}

interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  rating: number;
  specialties: string[];
}

interface BookingData {
  propertyId: string;
  date: Date;
  timeSlot: TimeSlot | null;
  agent: Agent | null;
  duration: number;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
  contactMethod: string;
  reminder: boolean;
}

interface BookingFormProps {
  bookingData: BookingData;
  properties: Property[];
  onInputChange: (field: keyof BookingData, value: string | number | boolean | Date | TimeSlot | Agent | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  onBack: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ 
  bookingData, 
  properties, 
  onInputChange, 
  onSubmit, 
  loading,
  onBack
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!bookingData.propertyId) {
      alert('Please select a property for the tour');
      return;
    }
    
    if (!bookingData.name.trim()) {
      alert('Please enter your full name');
      return;
    }
    
    if (!bookingData.email.trim() || !/\S+@\S+\.\S+/.test(bookingData.email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    if (!bookingData.phone.trim()) {
      alert('Please enter your phone number');
      return;
    }
    
    onSubmit(e);
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Property Selection */}
          <div className="md:col-span-2">
            <label htmlFor="propertyId" className="block text-sm font-medium text-gray-700 mb-2">
              Select Property for Tour
            </label>
            <select
              id="propertyId"
              value={bookingData.propertyId}
              onChange={(e) => onInputChange('propertyId', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            >
              <option value="">Choose a property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} - {property.location}
                </option>
              ))}
            </select>
          </div>

          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={bookingData.name}
              onChange={(e) => onInputChange('name', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={bookingData.email}
              onChange={(e) => onInputChange('email', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              value={bookingData.phone}
              onChange={(e) => onInputChange('phone', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            />
          </div>

          {/* Contact Method */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Contact Method
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['email', 'phone', 'sms'].map((method) => (
                <label 
                  key={method}
                  className={`flex items-center justify-center px-4 py-3 border rounded-lg cursor-pointer ${
                    bookingData.contactMethod === method
                      ? 'border-amber-500 bg-amber-50 text-amber-700'
                      : 'border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="contactMethod"
                    value={method}
                    checked={bookingData.contactMethod === method}
                    onChange={(e) => onInputChange('contactMethod', e.target.value)}
                    className="sr-only"
                    aria-label={`Contact by ${method}`}
                  />
                  <span className="capitalize">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div className="md:col-span-2">
            <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
              Special Requests
            </label>
            <textarea
              id="specialRequests"
              value={bookingData.specialRequests}
              onChange={(e) => onInputChange('specialRequests', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              placeholder="Any specific requirements for your virtual tour..."
            />
          </div>

          {/* Reminder */}
          <div className="md:col-span-2">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="reminder"
                  type="checkbox"
                  checked={bookingData.reminder}
                  onChange={(e) => onInputChange('reminder', e.target.checked)}
                  className="w-5 h-5 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="reminder" className="font-medium text-gray-700">
                  Send me a reminder 24 hours before the tour
                </label>
                <p className="text-gray-500">
                  We'll send you a notification to ensure you don't miss your virtual tour
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to Agent Selection
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 py-3 rounded-lg font-medium text-white transition-all ${
              loading 
                ? 'bg-amber-400 cursor-not-allowed' 
                : 'bg-amber-500 hover:bg-amber-600 shadow-md hover:shadow-lg'
            }`}
          >
            {loading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </div>
            ) : (
              'Schedule Virtual Tour'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;