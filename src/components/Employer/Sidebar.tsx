import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  MessageSquare,
  Building2,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/employer/dashboard', color: 'text-blue-600' },
    { icon: FileText, label: 'Generate JD', path: '/generate-jd', color: 'text-green-600' },
    { icon: Users, label: 'Resume Scoring', path: '/resume-scoring', color: 'text-purple-600' },
    { icon: MessageSquare, label: 'Question Gen', path: '/question-generation', color: 'text-orange-600' }
  ];

  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-white/95 backdrop-blur-lg border-r border-gray-200 shadow-xl z-40 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className={`${collapsed ? 'p-2' : 'p-4'}`}>
        <div className={`flex items-center ${collapsed ? 'justify-center mb-4' : 'justify-between mb-8'}`}>
          {!collapsed && (
            <div className="flex items-center space-x-3 transition-opacity duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  HireFlow
                </h1>
                <p className="text-xs text-gray-500">Employer Portal</p>
              </div>
            </div>
          )}
          <button
            onClick={() => onToggle(!collapsed)}
            className={`${collapsed ? 'w-10 h-10' : 'w-8 h-8'} rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center`}
          >
            {collapsed ? <Menu className="w-6 h-6 text-gray-600" /> : <X className="w-5 h-5" />}
          </button>
        </div>

        <nav className={`${collapsed ? 'space-y-3' : 'space-y-2'}`}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center ${collapsed ? 'justify-center p-2' : 'space-x-3 p-3'} rounded-xl transition-all duration-300 group relative ${
                  isActive 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5'} ${isActive ? 'text-white' : `${item.color} group-hover:text-indigo-600`}`} />
                {!collapsed && (
                  <span className="font-medium transition-opacity duration-300">
                    {item.label}
                  </span>
                )}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

      </div>
    </div>
  );
};

export default Sidebar;