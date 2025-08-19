import { useState } from 'react';
import { UserProfile, WorkExperience, Education, Certification, Language } from '../types';

export const useProfile = () => {
  const [profile, setProfile] = useState<UserProfile>({
    id: '1',
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    title: 'Senior Software Engineer',
    summary: 'Experienced software engineer with 8+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about building scalable applications and leading high-performing teams.',
    experience: [
      {
        id: '1',
        title: 'Senior Software Engineer',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        startDate: new Date('2022-01-15'),
        endDate: undefined,
        current: true,
        description: 'Lead development of customer-facing web applications using React, TypeScript, and Node.js. Collaborate with cross-functional teams to deliver high-quality software solutions.',
        achievements: [
          'Improved application performance by 40% through code optimization and caching strategies',
          'Led a team of 5 developers in migrating legacy systems to modern architecture',
          'Implemented automated testing pipeline reducing deployment time by 60%',
        ],
      },
      {
        id: '2',
        title: 'Full Stack Developer',
        company: 'StartupXYZ',
        location: 'New York, NY',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2021-12-31'),
        current: false,
        description: 'Developed and maintained web applications using React, Python, and PostgreSQL. Worked closely with product team to implement new features and improve user experience.',
        achievements: [
          'Built responsive web application serving 10,000+ daily active users',
          'Reduced API response time by 50% through database optimization',
          'Mentored 3 junior developers and conducted code reviews',
        ],
      },
      {
        id: '3',
        title: 'Frontend Developer',
        company: 'WebSolutions Ltd.',
        location: 'Austin, TX',
        startDate: new Date('2017-03-01'),
        endDate: new Date('2019-05-31'),
        current: false,
        description: 'Specialized in creating responsive and accessible user interfaces using HTML, CSS, JavaScript, and React. Collaborated with designers to implement pixel-perfect designs.',
        achievements: [
          'Developed reusable component library used across 5+ projects',
          'Improved website accessibility score from 65% to 95%',
          'Reduced page load time by 35% through performance optimization',
        ],
      },
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Science in Computer Science',
        institution: 'University of California, Berkeley',
        location: 'Berkeley, CA',
        startDate: new Date('2013-08-01'),
        endDate: new Date('2017-05-15'),
        gpa: 3.8,
        honors: ['Magna Cum Laude', 'Dean\'s List'],
      },
    ],
    skills: [
      'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL',
      'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'Git', 'GraphQL', 'REST APIs',
      'HTML5', 'CSS3', 'Tailwind CSS', 'Jest', 'Cypress', 'Agile', 'Scrum',
    ],
    certifications: [
      {
        id: '1',
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        issueDate: new Date('2023-03-15'),
        expiryDate: new Date('2026-03-15'),
        credentialId: 'AWS-SAA-123456789',
        url: 'https://aws.amazon.com/certification/verify',
      },
      {
        id: '2',
        name: 'Certified Kubernetes Administrator',
        issuer: 'Cloud Native Computing Foundation',
        issueDate: new Date('2022-11-20'),
        expiryDate: new Date('2025-11-20'),
        credentialId: 'CKA-987654321',
        url: 'https://training.linuxfoundation.org/certification/verify',
      },
    ],
    languages: [
      {
        id: '1',
        name: 'English',
        proficiency: 'native',
      },
      {
        id: '2',
        name: 'Spanish',
        proficiency: 'conversational',
      },
    ],
    linkedinUrl: 'https://linkedin.com/in/alexjohnson',
    githubUrl: 'https://github.com/alexjohnson',
    portfolioUrl: 'https://alexjohnson.dev',
    preferences: {
      jobTypes: ['full-time', 'remote'],
      locations: ['San Francisco, CA', 'New York, NY', 'Remote'],
      salaryRange: {
        min: 120000,
        max: 180000,
      },
      remoteWork: true,
    },
  });

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const addExperience = (experience: Omit<WorkExperience, 'id'>) => {
    const newExperience = {
      ...experience,
      id: Date.now().toString(),
    };
    setProfile(prev => ({
      ...prev,
      experience: [newExperience, ...prev.experience],
    }));
  };

  const updateExperience = (id: string, updates: Partial<WorkExperience>) => {
    setProfile(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    }));
  };

  const deleteExperience = (id: string) => {
    setProfile(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id),
    }));
  };

  const addEducation = (education: Omit<Education, 'id'>) => {
    const newEducation = {
      ...education,
      id: Date.now().toString(),
    };
    setProfile(prev => ({
      ...prev,
      education: [newEducation, ...prev.education],
    }));
  };

  const updateEducation = (id: string, updates: Partial<Education>) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, ...updates } : edu
      ),
    }));
  };

  const deleteEducation = (id: string) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id),
    }));
  };

  const addSkill = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  };

  const removeSkill = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill),
    }));
  };

  const addCertification = (certification: Omit<Certification, 'id'>) => {
    const newCertification = {
      ...certification,
      id: Date.now().toString(),
    };
    setProfile(prev => ({
      ...prev,
      certifications: [newCertification, ...prev.certifications],
    }));
  };

  const updateCertification = (id: string, updates: Partial<Certification>) => {
    setProfile(prev => ({
      ...prev,
      certifications: prev.certifications.map(cert =>
        cert.id === id ? { ...cert, ...updates } : cert
      ),
    }));
  };

  const deleteCertification = (id: string) => {
    setProfile(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert.id !== id),
    }));
  };

  return {
    profile,
    updateProfile,
    addExperience,
    updateExperience,
    deleteExperience,
    addEducation,
    updateEducation,
    deleteEducation,
    addSkill,
    removeSkill,
    addCertification,
    updateCertification,
    deleteCertification,
  };
};