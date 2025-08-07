// src/components/UI/CalendarCard.jsx

import React from 'react';
import { FiChevronRight } from 'react-icons/fi';

const days = [
  { name: 'Tuesday', date: 5 },
  { name: 'Wednesday', date: 6 },
  { name: 'Thursday', date: 7 },
  { name: 'Friday', date: 8 },
  { name: 'Saturday', date: 9 },
  { name: 'Sunday', date: 10 },
  { name: 'Monday', date: 11 },
];

const activeDay = new Date().toLocaleString('en-US', { weekday: 'long' });

const CalendarCard = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold">Calendar / Schedule</h2>
        <FiChevronRight className="text-gray-500 text-xl" />
      </div>

      {/* Day List */}
      <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-1">
        {days.map((day, index) => {
          const isActive = day.name === activeDay;

          return (
            <div
              key={index}
              className={`flex flex-col items-center justify-center px-4 py-3 rounded-full min-w-[60px] transition-all duration-300 ${
                isActive
                  ? 'bg-violet-600 text-white shadow-md font-semibold'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <span className="text-sm">{day.name}</span>
              <span className="text-lg font-medium mt-1">{day.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarCard;
