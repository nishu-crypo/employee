import { useState, useEffect } from 'react';
import { Job } from '../types';

interface UseJobSearchProps {
  search: string;
  location: string;
  type: string;
}

export const useJobSearch = ({ search, location, type }: UseJobSearchProps) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'full-time',
      salary: { min: 120, max: 180 },
      description: 'We are looking for a skilled Senior Frontend Developer to join our dynamic team. You will be responsible for developing user interfaces and implementing visual elements that users interact with through their web browser.',
      requirements: ['React', 'TypeScript', 'JavaScript', 'CSS3', 'HTML5', 'Git'],
      benefits: ['Health Insurance', 'Dental Insurance', '401k', 'Remote Work'],
      postedAt: new Date('2024-01-20'),
      applied: false,
    },
    {
      id: '2',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'full-time',
      salary: { min: 100, max: 150 },
      description: 'Join our innovative startup as a Full Stack Engineer. You will work on cutting-edge projects using modern technologies and have the opportunity to make a significant impact on our product.',
      requirements: ['Node.js', 'React', 'MongoDB', 'Express', 'AWS', 'Docker'],
      benefits: ['Equity', 'Flexible Hours', 'Health Insurance', 'Learning Budget'],
      postedAt: new Date('2024-01-19'),
      applied: true,
    },
    {
      id: '3',
      title: 'React Developer',
      company: 'InnovateLab',
      location: 'Austin, TX',
      type: 'contract',
      salary: { min: 80, max: 120 },
      description: 'We need a React Developer for a 6-month contract to help build our new customer portal. Experience with modern React patterns and state management is essential.',
      requirements: ['React', 'Redux', 'JavaScript', 'REST APIs', 'Testing'],
      benefits: ['Hourly Rate', 'Flexible Schedule', 'Remote Options'],
      postedAt: new Date('2024-01-18'),
      applied: false,
    },
    {
      id: '4',
      title: 'Python Backend Developer',
      company: 'DataFlow Systems',
      location: 'Seattle, WA',
      type: 'full-time',
      salary: { min: 110, max: 160 },
      description: 'Looking for a Python Backend Developer to work on our data processing pipeline. You will design and implement scalable backend services.',
      requirements: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Kubernetes'],
      benefits: ['Health Insurance', 'Stock Options', 'Paid Time Off', 'Training'],
      postedAt: new Date('2024-01-17'),
      applied: false,
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      company: 'CloudTech Solutions',
      location: 'Remote',
      type: 'remote',
      salary: { min: 130, max: 190 },
      description: 'Remote DevOps Engineer position focusing on cloud infrastructure and automation. Experience with AWS and container orchestration required.',
      requirements: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux', 'Docker'],
      benefits: ['Remote Work', 'Health Insurance', 'Equipment Allowance'],
      postedAt: new Date('2024-01-16'),
      applied: false,
    },
  ];

  useEffect(() => {
    setLoading(true);
    
    // Simulate API delay
    const timer = setTimeout(() => {
      let filteredJobs = mockJobs;
      
      if (search) {
        filteredJobs = filteredJobs.filter(job =>
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.company.toLowerCase().includes(search.toLowerCase()) ||
          job.requirements.some(req => req.toLowerCase().includes(search.toLowerCase()))
        );
      }
      
      if (location) {
        filteredJobs = filteredJobs.filter(job =>
          job.location.toLowerCase().includes(location.toLowerCase())
        );
      }
      
      if (type) {
        filteredJobs = filteredJobs.filter(job => job.type === type);
      }
      
      setJobs(filteredJobs);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [search, location, type]);

  const applyToJob = (jobId: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, applied: true } : job
      )
    );
  };

  return {
    jobs,
    loading,
    applyToJob,
  };
};