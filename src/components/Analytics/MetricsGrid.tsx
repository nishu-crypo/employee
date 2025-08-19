import React from 'react';
import { FileText, TrendingUp, Calendar, Clock, Eye, Target } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { AnalyticsData } from '../../types/analytics';

interface MetricsGridProps {
  analytics: AnalyticsData;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ analytics }) => {
  const metrics = [
    {
      title: 'Applications Sent',
      value: analytics.applicationsSent,
      change: 12,
      isPositive: true,
      icon: FileText,
      iconColor: 'bg-blue-100 text-blue-600',
      valueColor: 'text-blue-600'
    },
    {
      title: 'Response Rate',
      value: `${analytics.responseRate}%`,
      change: 8,
      isPositive: true,
      icon: TrendingUp,
      iconColor: 'bg-green-100 text-green-600',
      valueColor: 'text-green-600'
    },
    {
      title: 'Interviews',
      value: analytics.interviewsScheduled,
      change: 15,
      isPositive: true,
      icon: Calendar,
      iconColor: 'bg-purple-100 text-purple-600',
      valueColor: 'text-purple-600'
    },
    {
      title: 'Avg Response (days)',
      value: analytics.avgResponseTime,
      change: 5,
      isPositive: false,
      icon: Clock,
      iconColor: 'bg-orange-100 text-orange-600',
      valueColor: 'text-orange-600'
    },
    {
      title: 'Profile Views',
      value: analytics.profileViews,
      change: 22,
      isPositive: true,
      icon: Eye,
      iconColor: 'bg-indigo-100 text-indigo-600',
      valueColor: 'text-indigo-600'
    },
    {
      title: 'Resume Score',
      value: `${analytics.resumeScore}%`,
      change: 3,
      isPositive: true,
      icon: Target,
      iconColor: 'bg-yellow-100 text-yellow-600',
      valueColor: 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <MetricCard
          key={index}
          title={metric.title}
          value={metric.value}
          change={metric.change}
          isPositive={metric.isPositive}
          icon={metric.icon}
          iconColor={metric.iconColor}
          valueColor={metric.valueColor}
        />
      ))}
    </div>
  );
};