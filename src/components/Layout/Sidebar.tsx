import {
    BarChart2,
    FileText,
    LayoutDashboard,
    MessageCircle,
    Search,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'AI Resume', icon: FileText, path: '/resume' },
    { name: 'Job Search', icon: Search, path: '/search' },
    { name: 'Analytics', icon: BarChart2, path: '/analytics' },
    { name: 'Mock Interview', icon: MessageCircle, path: '/interview' },
];

export const Sidebar = () => {
    return (
        <div className="w-64 bg-white border-r border-gray-200">
            <div className="p-6 flex items-center">
                <div className="bg-blue-500 p-2 rounded-lg">
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                    </svg>
                </div>
                <span className="ml-3 text-xl font-bold text-gray-800">
                    JobMatch
                </span>
            </div>

            <nav className="mt-6 px-4">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg ${
                                        isActive
                                            ? 'bg-blue-50 text-blue-600'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5 mr-3" />
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};
