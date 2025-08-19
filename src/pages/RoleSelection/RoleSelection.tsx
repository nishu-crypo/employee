import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Briefcase, ArrowRight } from 'lucide-react';

export const RoleSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelection = (role: 'employee' | 'employer') => {
    if (role === 'employee') {
      navigate('/employee/dashboard');
    } else {
      navigate('/employer/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to JobPortal
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Choose your role to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Employee Card */}
          <div 
            onClick={() => handleRoleSelection('employee')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">I'm an Employee</h2>
              <p className="text-gray-600 mb-6">
                Looking for job opportunities, want to improve my resume, or practice interviews
              </p>
              <div className="space-y-2 text-sm text-gray-500 mb-8">
                <div className="flex items-center justify-center">
                  <span>• AI Resume Analysis</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Job Search & Applications</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Mock Interviews</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Career Analytics</span>
                </div>
              </div>
              <div className="flex items-center justify-center text-blue-600 group-hover:text-blue-700 font-medium">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Employer Card */}
          <div 
            onClick={() => handleRoleSelection('employer')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <Briefcase className="w-10 h-10 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">I'm an Employer</h2>
              <p className="text-gray-600 mb-6">
                Looking to hire talent, create job descriptions, or manage recruitment
              </p>
              <div className="space-y-2 text-sm text-gray-500 mb-8">
                <div className="flex items-center justify-center">
                  <span>• AI Job Description Generator</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Resume Scoring & Analysis</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Interview Question Generation</span>
                </div>
                <div className="flex items-center justify-center">
                  <span>• Candidate Management</span>
                </div>
              </div>
              <div className="flex items-center justify-center text-purple-600 group-hover:text-purple-700 font-medium">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            You can always switch between roles later in your account settings
          </p>
        </div>
      </div>
    </div>
  );
};