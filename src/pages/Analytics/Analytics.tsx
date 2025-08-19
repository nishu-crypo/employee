import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { StatCard } from '../../components/UI/StatCard';
import { useAnalyticsData } from '../../hooks/useAnalyticsData';

const COLORS = ['#4338ca', '#9333ea', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export const Analytics: React.FC = () => {
  const { data } = useAnalyticsData();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your job search performance</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Response Rate"
          value={`${data.responseRate}%`}
          icon={Target}
          trend={{ value: 5, isPositive: true }}
          color="success"
        />
        <StatCard
          title="Avg Response Time"
          value={`${data.avgResponseTime} days`}
          icon={Clock}
          trend={{ value: 2, isPositive: false }}
          color="warning"
        />
        <StatCard
          title="Interview Rate"
          value="18%"
          icon={Award}
          trend={{ value: 3, isPositive: true }}
          color="primary"
        />
        <StatCard
          title="Success Score"
          value="87/100"
          icon={TrendingUp}
          trend={{ value: 8, isPositive: true }}
          color="secondary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Trends */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Application Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.applicationTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#6b7280' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#6b7280' }}
              />
              <Tooltip
                contentStyle={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Bar 
                dataKey="value" 
                fill="url(#gradient-primary)"
                radius={[4, 4, 0, 0]}
              />
              <defs>
                <linearGradient id="gradient-primary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4338ca" />
                  <stop offset="100%" stopColor="#9333ea" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Job Type Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Job Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.jobTypeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.jobTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Skills Radar */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Skills Match Analysis</h3>
        <div className="flex justify-center">
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={data.skillsRadar}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis 
                dataKey="name" 
                tick={{ fontSize: 12, fill: '#6b7280' }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: '#9ca3af' }}
              />
              <Radar
                name="Skills"
                dataKey="value"
                stroke="#4338ca"
                fill="#4338ca"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};