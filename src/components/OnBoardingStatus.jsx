// OnboardingStatus.jsx
import React from 'react';
import ProgressBar from './UI/ProgressBar';

const OnboardingStatus = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold">Onboarding</h3>
        <span className="text-sm text-gray-400">30.10.2025</span>
      </div>
      <div className="flex justify-between text-sm mb-1">
        <p className="font-medium">New Employee</p>
        <p>End Date: 30.10.2025</p>
      </div>
      <p className="text-sm mb-2">Onboarding Required</p>
      <ProgressBar percent={35} />
    </div>
  );
};

export default OnboardingStatus;
