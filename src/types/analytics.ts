export interface AnalyticsData {
  applicationsSent: number;
  responseRate: number;
  interviewsScheduled: number;
  avgResponseTime: number;
  profileViews: number;
  resumeScore: number;
}

export interface ApplicationTrend {
  month: string;
  applications: number;
  responses: number;
  interviews: number;
}

export interface JobTypeData {
  type: string;
  count: number;
  percentage: number;
  color: string;
}

export interface Activity {
  action: string;
  date: string;
  type: 'application' | 'view' | 'interview' | 'response';
}

export interface Insight {
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
  icon: string;
}