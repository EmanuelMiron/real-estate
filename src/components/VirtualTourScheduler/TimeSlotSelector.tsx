import React, { useState, useEffect } from 'react';
import { format, isSameDay } from 'date-fns';

interface TimeSlot {
  id: string;
  time: Date;
  duration: number;
  agentId: string;
  available: boolean;
}

interface TimeSlotSelectorProps {
  selectedDate: Date;
  duration: number;
  onDurationChange: (duration: number) => void;
  onTimeSlotSelect: (timeSlot: TimeSlot) => void;
}

// Mock time slots data
const generateTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const startHour = 9; // 9 AM
  const endHour = 18; // 6 PM
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = new Date(date);
      time.setHours(hour, minute, 0, 0);
      
      // Randomly mark some slots as unavailable
      const isPastTime = time < new Date() && isSameDay(time, new Date());
      const isUnavailable = Math.random() > 0.7;
      
      slots.push({
        id: `${hour}-${minute}`,
        time: time,
        duration: 30,
        agentId: `agent-${Math.floor(Math.random() * 4) + 1}`,
        available: !isPastTime && !isUnavailable,
      });
    }
  }
  
  return slots;
};

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({ 
  selectedDate, 
  duration, 
  onDurationChange, 
  onTimeSlotSelect 
}) => {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  
  useEffect(() => {
    setTimeSlots(generateTimeSlots(selectedDate));
  }, [selectedDate]);
  
  const handleDurationChange = (newDuration: number) => {
    onDurationChange(newDuration);
  };
  
  const isSlotSelected = () => {
    // In a real app, you would compare with selected slot
    return false;
  };
  
  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Select Tour Duration</h3>
        <div className="flex flex-wrap gap-3">
          {[30, 60, 90].map((dur) => (
            <button
              key={dur}
              type="button"
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                duration === dur
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => handleDurationChange(dur)}
              aria-pressed={duration === dur}
            >
              {dur} minutes
            </button>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-700 mb-4">
          Available Time Slots for {format(selectedDate, 'MMMM d, yyyy')}
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {timeSlots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              disabled={!slot.available}
              className={`p-3 rounded-lg text-center transition-all ${
                slot.available
                  ? 'bg-white border border-gray-200 hover:border-amber-300 hover:bg-amber-50 text-gray-800'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              } ${
                isSlotSelected()
                  ? 'border-2 border-amber-500 bg-amber-50'
                  : ''
              }`}
              onClick={() => slot.available && onTimeSlotSelect(slot)}
              aria-label={`${format(slot.time, 'h:mm a')} - ${slot.available ? 'Available' : 'Booked'}`}
              aria-disabled={!slot.available}
            >
              <div className="font-medium">
                {format(slot.time, 'h:mm a')}
              </div>
              <div className="text-xs mt-1">
                {slot.available ? 'Available' : 'Booked'}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-amber-500 rounded mr-2"></div>
          <span>Selected slot</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-white border border-gray-300 rounded mr-2"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-100 rounded mr-2"></div>
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
};

export default TimeSlotSelector;