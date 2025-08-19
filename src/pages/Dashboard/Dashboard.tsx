import React from 'react';
import { 
  FileText, 
  Eye, 
  Target, 
  Calendar,
  TrendingUp,
  Clock,
  MapPin,
  Building,
  Search,
  BarChart3,
} from 'lucide-react';
import { StatCard } from '../../components/UI/StatCard';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { useDashboardData } from '../../hooks/useDashboardData';

export const Dashboard: React.FC = () => {
  const { stats, recentApplications, upcomingInterviews, recentActivity } = useDashboardData();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Applications Sent"
          value={stats.applicationsCount}
          icon={FileText}
          trend={{ value: 12, isPositive: true }}
          color="primary"
        />
        <StatCard
          title="Profile Views"
          value={stats.profileViews}
          icon={Eye}
          trend={{ value: 8, isPositive: true }}
          color="secondary"
        />
        <StatCard
          title="Resume Score"
          value={`${stats.resumeScore}%`}
          icon={Target}
          trend={{ value: 5, isPositive: true }}
          color="success"
        />
        <StatCard
          title="Interviews Scheduled"
          value={stats.interviewsScheduled}
          icon={Calendar}
          trend={{ value: 2, isPositive: true }}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Building className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{app.jobTitle}</h3>
                      <p className="text-sm text-gray-600">{app.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      app.status === 'interview' 
                        ? 'bg-green-100 text-green-800'
                        : app.status === 'reviewing'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Upcoming Interviews */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Interviews</h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingInterviews.map((interview) => (
              <div key={interview.id} className="p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg border border-primary-100">
                <h3 className="font-medium text-gray-900">{interview.jobTitle}</h3>
                <p className="text-sm text-gray-600 mb-2">{interview.company}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(interview.date).toLocaleDateString()}
                  </div>
                  <span className="capitalize">{interview.type}</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="primary" className="w-full mt-4">
            Schedule Interview
          </Button>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <TrendingUp className="w-5 h-5 text-gray-400" />
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500">
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Links */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="flex flex-col items-center p-6 h-auto hover:bg-primary-50 hover:border-primary-300 group"
            onClick={() => window.location.href = '/ai-resume'}
          >
            <div className="p-3 bg-primary-100 rounded-xl mb-3 group-hover:bg-primary-200 transition-colors">
              <FileText className="w-6 h-6 text-primary-600" />
            </div>
            <span className="font-medium text-gray-900">AI Resume Analyzer</span>
            <span className="text-sm text-gray-600 mt-1 text-center">Get AI-powered insights to optimize your resume</span>
          </Button>
          
          <Button
            variant="outline"
            className="flex flex-col items-center p-6 h-auto hover:bg-secondary-50 hover:border-secondary-300 group"
            onClick={() => window.location.href = '/job-search'}
          >
            <div className="p-3 bg-secondary-100 rounded-xl mb-3 group-hover:bg-secondary-200 transition-colors">
              <Search className="w-6 h-6 text-secondary-600" />
            </div>
            <span className="font-medium text-gray-900">Job Search</span>
            <span className="text-sm text-gray-600 mt-1 text-center">Find your next opportunity with smart filters</span>
          </Button>
          
          <Button
            variant="outline"
            className="flex flex-col items-center p-6 h-auto hover:bg-green-50 hover:border-green-300 group"
            onClick={() => window.location.href = '/analytics'}
          >
            <div className="p-3 bg-green-100 rounded-xl mb-3 group-hover:bg-green-200 transition-colors">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <span className="font-medium text-gray-900">Analytics</span>
            <span className="text-sm text-gray-600 mt-1 text-center">Track your job search performance</span>
          </Button>
        </div>
      </Card>
    </div>
  );
};