import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  Eye,
  FileText,
  Calendar,
  Clock,
  Target,
  Award,
  BarChart3,
  PieChart,
  Activity,
  Download,
  Zap,
  Users,
  MapPin,
  Briefcase,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Filter
} from 'lucide-react';

export const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('applications');
  
  const analytics = {
    applicationsSent: 47,
    responseRate: 23,
    interviewsScheduled: 11,
    avgResponseTime: 5.2,
    profileViews: 234,
    resumeScore: 87,
    totalCompanies: 28,
    avgSalaryRange: '95k'
  };

  const applicationTrends = [
    { month: 'Jan', applications: 8, responses: 2, interviews: 1 },
    { month: 'Feb', applications: 12, responses: 3, interviews: 2 },
    { month: 'Mar', applications: 15, responses: 4, interviews: 3 },
    { month: 'Apr', applications: 9, responses: 2, interviews: 1 },
    { month: 'May', applications: 18, responses: 5, interviews: 4 },
    { month: 'Jun', applications: 22, responses: 7, interviews: 5 }
  ];

  const jobTypeData = [
    { type: 'Full-time', count: 32, percentage: 68, color: 'from-blue-500 to-blue-600' },
    { type: 'Remote', count: 10, percentage: 21, color: 'from-green-500 to-green-600' },
    { type: 'Contract', count: 3, percentage: 6, color: 'from-yellow-500 to-yellow-600' },
    { type: 'Part-time', count: 2, percentage: 4, color: 'from-purple-500 to-purple-600' }
  ];

  const topCompanies = [
    { name: 'TechCorp Inc.', applications: 5, responses: 2, logo: '🏢' },
    { name: 'StartupXYZ', applications: 4, responses: 1, logo: '🚀' },
    { name: 'InnovateLab', applications: 3, responses: 2, logo: '⚡' },
    { name: 'WebSolutions', applications: 3, responses: 1, logo: '💻' }
  ];

  const skillsInDemand = [
    { skill: 'React', demand: 85, trend: 'up' },
    { skill: 'TypeScript', demand: 78, trend: 'up' },
    { skill: 'Node.js', demand: 72, trend: 'stable' },
    { skill: 'Python', demand: 68, trend: 'up' },
    { skill: 'AWS', demand: 65, trend: 'down' }
  ];

  const recentActivity = [
    { action: 'Applied to Senior Frontend Developer at TechCorp', date: '2 hours ago', type: 'application', status: 'pending' },
    { action: 'Profile viewed by StartupXYZ recruiter', date: '5 hours ago', type: 'view', status: 'positive' },
    { action: 'Interview scheduled with InnovateLab', date: '1 day ago', type: 'interview', status: 'positive' },
    { action: 'Response received from WebSolutions', date: '2 days ago', type: 'response', status: 'positive' },
    { action: 'Applied to React Developer at DesignCo', date: '3 days ago', type: 'application', status: 'pending' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-3">
                Job Search Analytics
              </h1>
              <p className="text-gray-600 text-lg">Track your progress and optimize your job search strategy</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="1month">Last Month</option>
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
              <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Download className="w-5 h-5" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics - Enhanced Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Applications Sent */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm font-semibold">+12%</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">{analytics.applicationsSent}</p>
                <p className="text-sm text-gray-600">Applications Sent</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Response Rate */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm font-semibold">+8%</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">{analytics.responseRate}%</p>
                <p className="text-sm text-gray-600">Response Rate</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '23%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Interviews */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm font-semibold">+15%</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">{analytics.interviewsScheduled}</p>
                <p className="text-sm text-gray-600">Interviews Scheduled</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{ width: '55%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Views */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm font-semibold">+22%</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">{analytics.profileViews}</p>
                <p className="text-sm text-gray-600">Profile Views</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Application Trends - Enhanced */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Application Trends</h2>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setSelectedMetric('applications')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedMetric === 'applications' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Applications
                  </button>
                  <button 
                    onClick={() => setSelectedMetric('responses')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedMetric === 'responses' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Responses
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {applicationTrends.map((trend, index) => (
                  <div key={index} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{trend.month}</span>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-blue-600 font-semibold">{trend.applications} apps</span>
                        <span className="text-green-600 font-semibold">{trend.responses} responses</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="relative">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-700 group-hover:shadow-lg"
                            style={{ width: `${(trend.applications / 25) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-700 group-hover:shadow-lg"
                            style={{ width: `${(trend.responses / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Job Type Distribution - Enhanced */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Job Types</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {jobTypeData.map((item, index) => (
                  <div key={index} className="group hover:bg-gray-50 p-3 rounded-xl transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${item.color} shadow-sm`}></div>
                        <span className="font-semibold text-gray-900">{item.type}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-700">{item.count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${item.color} transition-all duration-500 group-hover:shadow-lg`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <div className="mt-1 text-right">
                      <span className="text-xs text-gray-500">{item.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Companies */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Top Companies</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {topCompanies.map((company, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{company.logo}</div>
                      <div>
                        <p className="font-semibold text-gray-900">{company.name}</p>
                        <p className="text-sm text-gray-600">{company.applications} applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-600">{company.responses} responses</p>
                      <p className="text-xs text-gray-500">{Math.round((company.responses / company.applications) * 100)}% rate</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills in Demand */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Skills in Demand</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {skillsInDemand.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-gray-900">{skill.skill}</span>
                      {skill.trend === 'up' && <ArrowUpRight className="w-4 h-4 text-green-500" />}
                      {skill.trend === 'down' && <ArrowDownRight className="w-4 h-4 text-red-500" />}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                          style={{ width: `${skill.demand}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{skill.demand}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg text-white overflow-hidden">
            <div className="p-6 border-b border-purple-400">
              <div className="flex items-center space-x-2">
                <Zap className="w-6 h-6" />
                <h2 className="text-xl font-bold">AI Insights</h2>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-300" />
                  <span className="font-semibold">Trending Up</span>
                </div>
                <p className="text-sm text-purple-100">Your application success rate is 23% higher than average for your experience level.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="w-5 h-5 text-blue-300" />
                  <span className="font-semibold">Recommendation</span>
                </div>
                <p className="text-sm text-purple-100">Focus on React and TypeScript roles - they show 40% higher response rates for your profile.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-yellow-300" />
                  <span className="font-semibold">Best Time</span>
                </div>
                <p className="text-sm text-purple-100">Apply between 9-11 AM on Tuesday-Thursday for optimal response rates.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};