export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: {
    min: number;
    max: number;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  isBookmarked: boolean;
  matchPercentage: number;
  companyLogo?: string;
}

export interface SearchFilters {
  jobType: string;
  salaryRange: string;
  experience: string;
  remote: boolean;
}