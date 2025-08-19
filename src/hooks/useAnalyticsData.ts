import { useState } from 'react';
import { AnalyticsData } from '../types';

export const useAnalyticsData = () => {
  const [data] = useState<AnalyticsData>({
    applicationTrends: [
      { name: 'Jan', value: 12 },
      { name: 'Feb', value: 19 },
      { name: 'Mar', value: 15 },
      { name: 'Apr', value: 22 },
      { name: 'May', value: 18 },
      { name: 'Jun', value: 24 },
    ],
    jobTypeDistribution: [
      { name: 'Full-time', value: 45 },
      { name: 'Contract', value: 25 },
      { name: 'Part-time', value: 15 },
      { name: 'Remote', value: 15 },
    ],
    skillsRadar: [
      { name: 'Frontend', value: 90 },
      { name: 'Backend', value: 75 },
      { name: 'DevOps', value: 60 },
      { name: 'Mobile', value: 40 },
      { name: 'Data Science', value: 30 },
      { name: 'Design', value: 50 },
    ],
    responseRate: 23,
    avgResponseTime: 5,
  });

  return { data };
};