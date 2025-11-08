import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addMonths, subMonths, isSameMonth, isSameDay, addDays } from 'date-fns';

interface CalendarViewProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ selectedDate, onDateSelect }) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={prevMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-semibold text-gray-800">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <button 
          onClick={nextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Next month"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = 'EEE';
    const startDate = startOfWeek(new Date());

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center font-medium text-gray-500 py-2">
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }

    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, 'd');
        const cloneDay = day;
        
        days.push(
          <div
            key={day.toString()}
            className={`h-16 p-1 border border-gray-100 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all
              ${isSameDay(day, selectedDate) 
                ? 'bg-amber-500 text-white' 
                : isSameMonth(day, monthStart)
                ? 'bg-white hover:bg-gray-50 text-gray-800'
                : 'bg-gray-50 text-gray-400'}
              ${isSameDay(day, new Date()) && !isSameDay(day, selectedDate) 
                ? 'border-2 border-amber-300' 
                : ''}
            `}
            onClick={() => onDateSelect(cloneDay)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onDateSelect(cloneDay);
              }
            }}
            tabIndex={isSameMonth(day, monthStart) ? 0 : -1}
            role="button"
            aria-label={`Select ${format(day, 'MMMM d, yyyy')}`}
          >
            <span className="text-sm font-medium">{formattedDate}</span>
            <div className="flex space-x-0.5 mt-1">
              {/* Mock availability indicators */}
              <div className={`w-1 h-1 rounded-full ${isSameDay(day, new Date()) ? 'bg-white' : 'bg-green-500'}`}></div>
              <div className={`w-1 h-1 rounded-full ${isSameDay(day, new Date()) ? 'bg-white' : 'bg-green-500'}`}></div>
              <div className={`w-1 h-1 rounded-full ${isSameDay(day, new Date()) ? 'bg-white' : 'bg-gray-300'}`}></div>
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7 gap-1 mb-1">
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      
      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-amber-500 rounded mr-2"></div>
          <span>Selected date</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>Available time slots</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
          <span>Limited availability</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;