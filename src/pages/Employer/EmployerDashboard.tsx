import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  FileText, 
  Calendar, 
  CheckCircle, 
  Plus,
  Users,
  MessageSquare,
  ArrowRight,
  Star,
  TrendingUp,
  Clock,
  Eye,
  Filter,
  Search,
  MoreVertical
} from 'lucide-react';

interface DashboardStats {
  activeJobs: number;
  totalApplications: number;
  interviewsScheduled: number;
  positionsFilled: number;
}

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  applications: number;
  status: 'Active' | 'Draft' | 'Closed';
  postedDate: string;
  urgency: 'High' | 'Medium' | 'Low';
}

interface Candidate {
  id: string;
  name: string;
  position: string;
  score: number;
  status: 'New' | 'Reviewing' | 'Interview' | 'Offer' | 'Hired' | 'Rejected';
  appliedDate: string;
  avatar: string;
}

interface RecentActivity {
  id: string;
  type: 'application' | 'interview' | 'hire' | 'job_posted';
  message: string;
  time: string;
}

export const EmployerDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  const [stats] = useState<DashboardStats>({
    activeJobs: 12,
    totalApplications: 248,
    interviewsScheduled: 18,
    positionsFilled: 5
  });

  const [jobPostings] = useState<JobPosting[]>([
    {
      id: '1',
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      applications: 45,
      status: 'Active',
      postedDate: '2 days ago',
      urgency: 'High'
    },
    {
      id: '2',
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote',
      type: 'Remote',
      applications: 32,
      status: 'Active',
      postedDate: '1 week ago',
      urgency: 'Medium'
    },
    {
      id: '3',
      title: 'UX Designer',
      department: 'Design',
      location: 'New York, NY',
      type: 'Full-time',
      applications: 28,
      status: 'Active',
      postedDate: '3 days ago',
      urgency: 'Medium'
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Austin, TX',
      type: 'Full-time',
      applications: 19,
      status: 'Draft',
      postedDate: '5 days ago',
      urgency: 'Low'
    }
  ]);

  const [topCandidates] = useState<Candidate[]>([
    {
      id: '1',
      name: 'Emily Rodriguez',
      position: 'Senior Frontend Developer',
      score: 96,
      status: 'Interview',
      appliedDate: '2 days ago',
      avatar: 'ER'
    },
    {
      id: '2',
      name: 'Michael Chen',
      position: 'DevOps Engineer',
      score: 94,
      status: 'Reviewing',
      appliedDate: '1 day ago',
      avatar: 'MC'
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      position: 'Product Manager',
      score: 92,
      status: 'New',
      appliedDate: '3 hours ago',
      avatar: 'SJ'
    },
    {
      id: '4',
      name: 'David Park',
      position: 'UX Designer',
      score: 90,
      status: 'Interview',
      appliedDate: '1 day ago',
      avatar: 'DP'
    }
  ]);

  const [recentActivity] = useState<RecentActivity[]>([
    { id: '1', type: 'application', message: 'New application from Sarah Johnson for Product Manager', time: '2 minutes ago' },
    { id: '2', type: 'interview', message: 'Interview scheduled with Emily Rodriguez', time: '1 hour ago' },
    { id: '3', type: 'job_posted', message: 'Senior Frontend Developer position posted', time: '2 hours ago' },
    { id: '4', type: 'hire', message: 'Alex Kim hired for Software Engineer position', time: '1 day ago' },
    { id: '5', type: 'application', message: 'New application from Michael Chen for DevOps Engineer', time: '1 day ago' }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCandidateStatusColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800';
      case 'Reviewing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Interview':
        return 'bg-purple-100 text-purple-800';
      case 'Offer':
        return 'bg-green-100 text-green-800';
      case 'Hired':
        return 'bg-emerald-100 text-emerald-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'interview':
        return <Calendar className="w-4 h-4 text-purple-600" />;
      case 'hire':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'job_posted':
        return <Briefcase className="w-4 h-4 text-orange-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Alex!</h1>
        <p className="text-gray-600">Here's what's happening with your recruitment today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Job Postings</p>
              <p className="text-3xl font-bold text-blue-600">{stats.activeJobs}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +2 this week
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-3xl font-bold text-green-600">{stats.totalApplications}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +15% this month
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Interviews Scheduled</p>
              <p className="text-3xl font-bold text-purple-600">{stats.interviewsScheduled}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +3 this week
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Positions Filled</p>
              <p className="text-3xl font-bold text-orange-600">{stats.positionsFilled}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +1 this month
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Job Postings */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Active Job Postings</h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Filter className="w-4 h-4 text-gray-500" />
                  </button>
                  <button 
                    onClick={() => navigate('/generate-jd')}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Job</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {jobPostings.map((job) => (
                <div key={job.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{job.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                          {job.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(job.urgency)}`}>
                          {job.urgency} Priority
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <span>{job.department}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{job.applications} applications</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>Posted {job.postedDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-gray-500" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Candidates */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Top Candidates</h2>
                <button 
                  onClick={() => navigate('/resume-scoring')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                >
                  View All <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {topCandidates.map((candidate) => (
                <div key={candidate.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {candidate.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{candidate.name}</h4>
                    <p className="text-sm text-gray-600">{candidate.position}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-500">{candidate.score}% match</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getCandidateStatusColor(candidate.status)}`}>
                        {candidate.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6 space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="p-1 bg-gray-100 rounded-full">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => navigate('/generate-jd')}
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all group"
              >
                <div className="p-3 bg-blue-600 rounded-full mr-4 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Generate Job Description</h3>
                  <p className="text-sm text-gray-600">Create AI-powered job descriptions</p>
                </div>
              </button>

              <button
                onClick={() => navigate('/resume-scoring')}
                className="flex items-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl hover:from-green-100 hover:to-green-200 transition-all group"
              >
                <div className="p-3 bg-green-600 rounded-full mr-4 group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Score Resumes</h3>
                  <p className="text-sm text-gray-600">AI-powered candidate evaluation</p>
                </div>
              </button>

              <button
                onClick={() => navigate('/question-generation')}
                className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all group"
              >
                <div className="p-3 bg-purple-600 rounded-full mr-4 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Generate Questions</h3>
                  <p className="text-sm text-gray-600">Create interview questions</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};