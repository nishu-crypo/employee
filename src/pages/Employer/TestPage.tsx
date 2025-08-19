import React from 'react';

export const TestPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900">Employer Test Page</h1>
      <p className="text-gray-600 mt-2">This is a simple test to verify employer routing works.</p>
      <div className="mt-4 p-4 bg-green-100 rounded-lg">
        <p className="text-green-800">✅ If you can see this page, the employer routing is working correctly!</p>
      </div>
    </div>
  );
};