import React from 'react';
import { Users, Briefcase } from 'lucide-react';
import type { UserType } from '../../types';

interface UserTypeToggleProps {
  value: UserType;
  onChange: (userType: UserType) => void;
  error?: string;
}

export const UserTypeToggle: React.FC<UserTypeToggleProps> = ({
  value,
  onChange,
  error
}) => {
  console.log('UserTypeToggle current value:', value);
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        I am a
      </label>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            console.log('Employee button clicked');
            onChange('employee');
          }}
          className={`
            flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all duration-200
            ${value === 'employee' 
              ? 'border-blue-500 bg-blue-50 text-blue-600 shadow-sm' 
              : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900'
            }
          `}
        >
          <Users className="w-5 h-5 mr-2" />
          Employee
        </button>
        <button
          type="button"
          onClick={() => {
            console.log('Employer button clicked');
            onChange('employer');
          }}
          className={`
            flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all duration-200
            ${value === 'employer' 
              ? 'border-purple-500 bg-purple-50 text-purple-600 shadow-sm' 
              : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900'
            }
          `}
        >
          <Briefcase className="w-5 h-5 mr-2" />
          Employer
        </button>
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};