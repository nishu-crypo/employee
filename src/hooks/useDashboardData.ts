import { useState, useEffect } from 'react';
import { DashboardStats, Application, Interview, Activity } from '../types';

export const useDashboardData = () => {
  const [stats] = useState<DashboardStats>({
    applicationsCount: 24,
    profileViews: 156,
    resumeScore: 87,
    interviewsScheduled: 3,
  });

  const [recentApplications] = useState<Application[]>([
    {
      id: '1',
      jobId: 'job-1',
      jobTitle: 'Senior Frontend Developer',
      company: 'TechCorp',
      status: 'interview',
      appliedAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
    },
    {
      id: '2',
      jobId: 'job-2',
      jobTitle: 'Full Stack Engineer',
      company: 'StartupXYZ',
      status: 'reviewing',
      appliedAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18'),
    },
    {
      id: '3',
      jobId: 'job-3',
      jobTitle: 'React Developer',
      company: 'InnovateLab',
      status: 'applied',
      appliedAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-22'),
    },
  ]);

  const [upcomingInterviews] = useState<Interview[]>([
    {
      id: '1',
      jobTitle: 'Senior Frontend Developer',
      company: 'TechCorp',
      date: new Date('2024-01-25T10:00:00'),
      type: 'video',
      duration: 60,
    },
    {
      id: '2',
      jobTitle: 'Product Manager',
      company: 'GrowthCo',
      date: new Date('2024-01-27T14:30:00'),
      type: 'onsite',
      duration: 90,
    },
  ]);

  const [recentActivity] = useState<Activity[]>([
    {
      id: '1',
      type: 'application',
      description: 'Applied to Senior Frontend Developer at TechCorp',
      timestamp: new Date('2024-01-22T09:30:00'),
    },
    {
      id: '2',
      type: 'profile-view',
      description: 'Your profile was viewed by a recruiter from StartupXYZ',
      timestamp: new Date('2024-01-21T16:45:00'),
    },
    {
      id: '3',
      type: 'interview',
      description: 'Interview scheduled with TechCorp for Jan 25th',
      timestamp: new Date('2024-01-20T11:15:00'),
    },
    {
      id: '4',
      type: 'resume-update',
      description: 'Resume score improved to 87%',
      timestamp: new Date('2024-01-19T14:20:00'),
    },
  ]);

  return {
    stats,
    recentApplications,
    upcomingInterviews,
    recentActivity,
  };
};