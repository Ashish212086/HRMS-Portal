// src/components/UI/Checklist.jsx
import React from 'react';
import ProgressBar from "./UI/ProgressBar";

const checklistItems = [
  { label: 'Office Tour', percent: 100, color: 'bg-green-500' },
  { label: 'Introduction to Management', percent: 95, color: 'bg-indigo-600' },
  { label: 'Work Tools Setup', percent: 35, color: 'bg-yellow-400' },
  { label: 'Intro to Colleagues', percent: 0, color: 'bg-red-400' },
];

const Checklist = () => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      <h3 className="text-base font-semibold mb-4">Checklist</h3>

      {checklistItems.map((item, index) => (
        <div key={index} className="mb-5">
          <div className="flex justify-between mb-1 text-sm text-gray-700">
            <span>{item.label}</span>
            <span>{item.percent}%</span>
          </div>
          <ProgressBar percent={item.percent} color={item.color} />
        </div>
      ))}
    </div>
  );
};

export default Checklist;
