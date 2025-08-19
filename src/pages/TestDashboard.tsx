import React from 'react';

export const TestDashboard: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Employee Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Applications</h3>
          <p className="text-3xl font-bold text-blue-600">24</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Profile Views</h3>
          <p className="text-3xl font-bold text-green-600">156</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Resume Score</h3>
          <p className="text-3xl font-bold text-purple-600">87%</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Interviews</h3>
          <p className="text-3xl font-bold text-orange-600">3</p>
        </div>
      </div>
      
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700">
            AI Resume Analysis
          </button>
          <button className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700">
            Job Search
          </button>
          <button className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700">
            Mock Interview
          </button>
        </div>
      </div>
    </div>
  );
};