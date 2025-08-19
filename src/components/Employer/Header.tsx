import React, { useState } from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';
import { useLocation } from 'react-router-dom';
// // import { ConnectionStatus } from '../ConnectionStatus';

const Header: React.FC = () => {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const titles = {
      '/': 'Dashboard',
      '/generate-jd': 'Generate Job Description',
      '/resume-scoring': 'Resume Scoring',
      '/question-generation': 'Question Generation',
      '/company-profile': 'Company Profile',
      '/settings': 'Settings'
    };
    return titles[location.pathname as keyof typeof titles] || 'Dashboard';
  };

  return (
    <header className="h-16 bg-white/30 backdrop-blur-lg border-b border-white/20 px-8 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <h1 className="text-xl font-semibold text-gray-900">{getPageTitle()}</h1>
        {/* <ConnectionStatus /> */}
      </div>

      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="relative">
          <div
            className={`flex items-center bg-white/50 backdrop-blur-sm border border-white/20 rounded-full transition-all duration-300 ${
              searchExpanded ? 'w-80' : 'w-10'
            }`}
          >
            <button
              onClick={() => setSearchExpanded(!searchExpanded)}
              className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-indigo-600 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            {searchExpanded && (
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 pr-4 transition-opacity duration-300"
                onBlur={() => setSearchExpanded(false)}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Notifications */}
        <button className="relative w-10 h-10 flex items-center justify-center text-gray-500 hover:text-indigo-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-900">Alex Johnson</p>
              <p className="text-xs text-gray-500">HR Manager</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-lg border border-white/20 rounded-xl shadow-xl py-2 z-50 animate-fade-in">
              <a href="/company-profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Company Profile
              </a>
              <a href="/employer/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Settings
              </a>
              <hr className="my-1 border-gray-200" />
              <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;