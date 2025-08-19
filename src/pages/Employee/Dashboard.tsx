import { ArrowRight, Building, Clock } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="p-6 bg-white min-h-screen">
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    Welcome back, Alex!
                </h1>
                <p className="text-gray-600">
                    Ready to discover amazing opportunities? ✨
                </p>

                <div className="mt-4 flex items-center">
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                        Premium Dashboard
                    </span>
                    <span className="ml-2 text-sm text-green-600">
                        Online & Active
                    </span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    title="Applications Sent"
                    value="24"
                    change="+15% this month"
                    icon={<Building className="w-5 h-5 text-blue-600" />}
                    color="blue"
                />
                <StatCard
                    title="Profile Views"
                    value="156"
                    change="+5% this month"
                    icon={<Building className="w-5 h-5 text-green-600" />}
                    color="green"
                />
                <StatCard
                    title="Resume Score"
                    value="87%"
                    change="+5% this month"
                    icon={<Building className="w-5 h-5 text-purple-600" />}
                    color="purple"
                />
                <StatCard
                    title="Interviews Scheduled"
                    value="3"
                    change="+3 this week"
                    icon={<Building className="w-5 h-5 text-orange-600" />}
                    color="orange"
                />
            </div>

            {/* Recent Applications */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Recent Applications
                    </h2>
                    <button
                        onClick={() => navigate('/applications')}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                    >
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                </div>

                <div className="space-y-4">
                    <ApplicationItem
                        title="Senior Frontend Developer"
                        company="TechCorp"
                        time="2 days ago"
                        status="Interview"
                    />
                    <ApplicationItem
                        title="Full Stack Engineer"
                        company="StartupXYZ"
                        time="1.6 days ago"
                        status="Reviewing"
                    />
                </div>
            </div>

            {/* Upcoming Interviews */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Upcoming Interviews
                </h2>

                <div className="space-y-4">
                    <InterviewItem
                        title="Senior Frontend Developer"
                        company="TechCorp"
                        time="Tomorrow at 10:00 AM"
                    />
                    <InterviewItem
                        title="Product Manager"
                        company="@masteco"
                        time="Friday at 2:30 PM"
                    />
                </div>
            </div>
        </div>
    );
};

// Reusable Stat Card Component
const StatCard = ({
    title,
    value,
    change,
    icon,
    color,
}: {
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
    color: string;
}) => {
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-600',
        green: 'bg-green-100 text-green-600',
        purple: 'bg-purple-100 text-purple-600',
        orange: 'bg-orange-100 text-orange-600',
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm text-gray-500 mb-1">{title}</p>
                    <p className="text-2xl font-bold text-gray-900">{value}</p>
                    <p className="text-sm text-green-500 mt-1">{change}</p>
                </div>
                <div
                    className={`p-2 rounded-lg ${
                        colorClasses[color as keyof typeof colorClasses]
                    }`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
};

// Reusable Application Item Component
const ApplicationItem = ({
    title,
    company,
    time,
    status,
}: {
    title: string;
    company: string;
    time: string;
    status: string;
}) => (
    <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-3">
            <Building className="w-5 h-5 text-gray-400" />
            <div>
                <h3 className="font-medium text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500">
                    {company} • {time}
                </p>
            </div>
        </div>
        <span className="text-sm text-gray-500">{status}</span>
    </div>
);

// Reusable Interview Item Component
const InterviewItem = ({
    title,
    company,
    time,
}: {
    title: string;
    company: string;
    time: string;
}) => (
    <div className="border border-gray-200 rounded-lg p-4">
        <h3 className="font-medium text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-500 mb-2">{company}</p>
        <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-1" />
            {time}
        </div>
    </div>
);
