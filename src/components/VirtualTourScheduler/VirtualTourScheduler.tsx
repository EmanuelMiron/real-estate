import React, { useState } from 'react';
import CalendarView from './CalendarView';
import TimeSlotSelector from './TimeSlotSelector';
import AgentSelector from './AgentSelector';
import BookingForm from './BookingForm';
import ConfirmationView from './ConfirmationView';
import { Agent } from '../../data/agents';
import { mockProperties } from '../../data/mockProperties';

// Define types
interface TimeSlot {
  id: string;
  time: Date;
  duration: number; // in minutes
  agentId: string;
  available: boolean;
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

const VirtualTourScheduler: React.FC = () => {
  // State management
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [bookingData, setBookingData] = useState<BookingData>({
    propertyId: '',
    date: new Date(),
    timeSlot: null,
    agent: null,
    duration: 60,
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
    contactMethod: 'email',
    reminder: true,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Handle date selection
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setBookingData({
      ...bookingData,
      date: date,
      timeSlot: null, // Reset time slot when date changes
    });
    setCurrentStep(2);
  };

  // Handle time slot selection
  const handleTimeSlotSelect = (timeSlot: TimeSlot) => {
    setBookingData({
      ...bookingData,
      timeSlot: timeSlot,
    });
    setCurrentStep(3);
  };

  // Handle agent selection
  const handleAgentSelect = (agent: Agent) => {
    setBookingData({
      ...bookingData,
      agent: agent,
    });
    setCurrentStep(4);
  };

  // Handle form input changes
  const handleInputChange = (field: keyof BookingData, value: string | number | boolean | Date | null) => {
    setBookingData({
      ...bookingData,
      [field]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setCurrentStep(5); // Move to confirmation
    }, 1500);
  };

  // Reset the booking process
  const handleReset = () => {
    setCurrentStep(1);
    setSelectedDate(new Date());
    setBookingData({
      propertyId: '',
      date: new Date(),
      timeSlot: null,
      agent: null,
      duration: 60,
      name: '',
      email: '',
      phone: '',
      specialRequests: '',
      contactMethod: 'email',
      reminder: true,
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 bg-white rounded-xl shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Virtual Tour Scheduler</h1>
        <p className="text-gray-600">Schedule your personalized luxury property tour</p>
      </div>

      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-amber-500 -z-10 transition-all duration-500 ease-in-out"
            style={{ width: `${(currentStep - 1) * 25}%` }}
          ></div>
          
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                currentStep >= step 
                  ? 'bg-amber-500 border-amber-500 text-white' 
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                {step}
              </div>
              <span className="mt-2 text-sm font-medium text-gray-600">
                {step === 1 && 'Calendar'}
                {step === 2 && 'Time'}
                {step === 3 && 'Agent'}
                {step === 4 && 'Details'}
                {step === 5 && 'Confirm'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Step 1: Calendar View */}
      {currentStep === 1 && (
        <div className="transition-all duration-300 ease-in-out">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select a Date</h2>
          <CalendarView 
            selectedDate={selectedDate} 
            onDateSelect={handleDateSelect} 
          />
        </div>
      )}

      {/* Step 2: Time Slot Selection */}
      {currentStep === 2 && (
        <div className="transition-all duration-300 ease-in-out">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select a Time Slot</h2>
          <TimeSlotSelector 
            selectedDate={selectedDate}
            duration={bookingData.duration}
            onDurationChange={(duration: number) => handleInputChange('duration', duration)}
            onTimeSlotSelect={handleTimeSlotSelect}
          />
        </div>
      )}

      {/* Step 3: Agent Selection */}
      {currentStep === 3 && (
        <div className="transition-all duration-300 ease-in-out">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select an Agent</h2>
          <AgentSelector 
            selectedAgent={bookingData.agent}
            onAgentSelect={handleAgentSelect}
          />
        </div>
      )}

      {/* Step 4: Booking Form */}
      {currentStep === 4 && (
        <div className="transition-all duration-300 ease-in-out">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Details</h2>
          <BookingForm 
            bookingData={bookingData}
            properties={mockProperties}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            loading={loading}
            onBack={() => setCurrentStep(3)}
          />
        </div>
      )}

      {/* Step 5: Confirmation */}
      {currentStep === 5 && (
        <div className="transition-all duration-300 ease-in-out">
          <ConfirmationView 
            bookingData={bookingData}
            onReset={handleReset}
          />
        </div>
      )}
    </div>
  );
};

export default VirtualTourScheduler;