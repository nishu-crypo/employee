import React from 'react';
import { Award, TrendingUp, Target, Clock } from 'lucide-react';

interface InsightCardProps {
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

const InsightCard: React.FC<InsightCardProps> = ({ type, title, message }) => {
  const getInsightStyles = (type: string) => {
    switch (type) {
      case 'success':
        return {
          bgColor: 'bg-green-50',
          textColor: 'text-green-700',
          titleColor: 'text-green-800',
          icon: <TrendingUp className="w-4 h-4 text-green-600" />
        };
      case 'info':
        return {
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-700',
          titleColor: 'text-blue-800',
          icon: <Target className="w-4 h-4 text-blue-600" />
        };
      case 'warning':
        return {
          bgColor: 'bg-yellow-50',
          textColor: 'text-yellow-700',
          titleColor: 'text-yellow-800',
          icon: <Clock className="w-4 h-4 text-yellow-600" />
        };
      default:
        return {
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-700',
          titleColor: 'text-gray-800',
          icon: <Target className="w-4 h-4 text-gray-600" />
        };
    }
  };

  const styles = getInsightStyles(type);

  return (
    <div className={`p-4 ${styles.bgColor} rounded-lg`}>
      <div className="flex items-center space-x-2 mb-2">
        {styles.icon}
        <span className={`text-sm font-semibold ${styles.titleColor}`}>{title}</span>
      </div>
      <p className={`text-sm ${styles.textColor}`}>{message}</p>
    </div>
  );
};

export const PerformanceInsights: React.FC = () => {
  const insights = [
    {
      type: 'success' as const,
      title: 'Great Progress!',
      message: 'Your response rate increased by 8% this month. Keep up the good work!'
    },
    {
      type: 'info' as const,
      title: 'Recommendation',
      message: 'Consider applying to more remote positions - they show higher response rates.'
    },
    {
      type: 'warning' as const,
      title: 'Timing Tip',
      message: 'Tuesday-Thursday applications get 15% more responses than weekend applications.'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Insights</h2>
          <Award className="w-5 h-5 text-gray-400" />
        </div>
      </div>
      <div className="p-6 space-y-4">
        {insights.map((insight, index) => (
          <InsightCard
            key={index}
            type={insight.type}
            title={insight.title}
            message={insight.message}
          />
        ))}
      </div>
    </div>
  );
};