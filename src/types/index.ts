export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salary: {
    min: number;
    max: number;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: Date;
  applied?: boolean;
  matchPercentage?: number;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: 'applied' | 'reviewing' | 'interview' | 'rejected' | 'offer';
  appliedAt: Date;
  updatedAt: Date;
}

export interface ResumeAnalysis {
  score: number;
  suggestions: string[];
  strengths: string[];
  sections: {
    experience: boolean;
    education: boolean;
    skills: boolean;
    summary: boolean;
  };
  keywords: string[];
  recommendedJobs?: Job[];
}

export interface DashboardStats {
  applicationsCount: number;
  profileViews: number;
  resumeScore: number;
  interviewsScheduled: number;
}

export interface Interview {
  id: string;
  jobTitle: string;
  company: string;
  date: Date;
  type: 'phone' | 'video' | 'onsite';
  duration: number;
}

export interface Activity {
  id: string;
  type: 'application' | 'profile-view' | 'interview' | 'resume-update';
  description: string;
  timestamp: Date;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface AnalyticsData {
  applicationTrends: ChartData[];
  jobTypeDistribution: ChartData[];
  skillsRadar: ChartData[];
  responseRate: number;
  avgResponseTime: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  title?: string;
  summary?: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications: Certification[];
  languages: Language[];
  avatar?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  preferences: {
    jobTypes: string[];
    locations: string[];
    salaryRange: {
      min: number;
      max: number;
    };
    remoteWork: boolean;
  };
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: Date;
  endDate?: Date;
  gpa?: number;
  honors?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  credentialId?: string;
  url?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'basic' | 'conversational' | 'fluent' | 'native';
}

export type UserType = 'employee' | 'employer';

export interface LoginData {
  email: string;
  password: string;
  userType: UserType;
}

export interface SignupData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  userType: UserType;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  userType: UserType;
}