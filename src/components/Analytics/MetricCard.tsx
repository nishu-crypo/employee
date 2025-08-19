import React from 'react';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  isPositive?: boolean;
  icon: LucideIcon;
  iconColor: string;
  valueColor: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  iconColor,
  valueColor,
}) => {
  const ChangeIcon = isPositive ? TrendingUp : TrendingDown;
  const changeColorClass = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <div className={`p-2 ${iconColor} rounded-lg`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`text-2xl font-bold ${valueColor}`}>{value}</span>
      </div>
      <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
      <div className={`flex items-center space-x-1 text-sm ${changeColorClass}`}>
        <ChangeIcon className="w-4 h-4" />
        <span>{Math.abs(change)}% vs last period</span>
      </div>
    </div>
  );
};