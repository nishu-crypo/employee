import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Filter, 
  Bookmark, 
  Clock, 
  DollarSign,
  Building,
  Users,
  Star,
  ExternalLink,
  Heart,
  Briefcase,
  X
} from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

interface Job {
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

interface SearchFilters {
  jobType: string;
  salaryRange: string;
  experience: string;
  remote: boolean;
}

export const JobSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState('relevance');
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const popularSearches = [
    'React Developer', 'Frontend Engineer', 'Full Stack', 'JavaScript', 
    'Senior Developer', 'Remote', 'TypeScript', 'Node.js'
  ];


  
  const [filters, setFilters] = useState<SearchFilters>({
    jobType: '',
    salaryRange: '',
    experience: '',
    remote: false
  });

  // Debounce search inputs for real-time filtering
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const debouncedLocation = useDebounce(location, 300);

  // Show loading state when user is typing
  React.useEffect(() => {
    if (searchQuery !== debouncedSearchQuery || location !== debouncedLocation) {
      setIsSearching(true);
    } else {
      setIsSearching(false);
    }
  }, [searchQuery, debouncedSearchQuery, location, debouncedLocation]);

  const [allJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: { min: 120000, max: 150000 },
      description: 'We are looking for an experienced frontend developer to join our dynamic team. You will be responsible for building user-facing features using React, TypeScript, and modern web technologies.',
      requirements: ['5+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks', 'Git workflow'],
      benefits: ['Health insurance', 'Remote work', '401k matching', 'Stock options'],
      postedAt: '2 days ago',
      isBookmarked: false,
      matchPercentage: 95
    },
    {
      id: '2',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      salary: { min: 100000, max: 130000 },
      description: 'Join our fast-growing startup as a full stack engineer. Work with cutting-edge technologies and help shape the future of our product.',
      requirements: ['Node.js experience', 'React/Vue.js', 'Database design', 'API development'],
      benefits: ['Equity package', 'Flexible hours', 'Learning budget', 'Catered meals'],
      postedAt: '1 week ago',
      isBookmarked: false,
      matchPercentage: 88
    },
    {
      id: '3',
      title: 'React Developer',
      company: 'InnovateLab',
      location: 'Remote',
      type: 'Remote',
      salary: { min: 90000, max: 120000 },
      description: 'Remote-first company seeking a React developer to work on innovative web applications. Great opportunity for growth and learning.',
      requirements: ['3+ years React', 'JavaScript ES6+', 'REST APIs', 'Testing frameworks'],
      benefits: ['100% remote', 'Health coverage', 'Professional development', 'Flexible PTO'],
      postedAt: '3 days ago',
      isBookmarked: false,
      matchPercentage: 82
    },
    {
      id: '4',
      title: 'Frontend Engineer',
      company: 'DesignCo',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: { min: 85000, max: 110000 },
      description: 'Creative frontend engineer needed to work closely with our design team to create beautiful, responsive web applications.',
      requirements: ['React/Angular experience', 'CSS/SASS', 'Design systems', 'Responsive design'],
      benefits: ['Creative environment', 'Design tools budget', 'Conference attendance', 'Team retreats'],
      postedAt: '5 days ago',
      isBookmarked: false,
      matchPercentage: 76
    },
    {
      id: '5',
      title: 'Senior Software Engineer',
      company: 'Enterprise Solutions',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: { min: 140000, max: 180000 },
      description: 'Lead technical initiatives and mentor junior developers in a collaborative environment. Work on large-scale applications serving millions of users.',
      requirements: ['7+ years experience', 'System design', 'Leadership skills', 'Cloud platforms'],
      benefits: ['Senior role', 'Mentorship opportunities', 'Stock options', 'Comprehensive benefits'],
      postedAt: '1 day ago',
      isBookmarked: false,
      matchPercentage: 91
    },
    {
      id: '6',
      title: 'JavaScript Developer',
      company: 'WebTech Solutions',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: { min: 75000, max: 95000 },
      description: 'Join our team to build modern web applications using JavaScript, Node.js, and various frontend frameworks.',
      requirements: ['JavaScript ES6+', 'Node.js', 'HTML/CSS', 'Version control'],
      benefits: ['Health insurance', 'Paid time off', 'Training budget', 'Flexible schedule'],
      postedAt: '4 days ago',
      isBookmarked: false,
      matchPercentage: 78
    },
    {
      id: '7',
      title: 'Backend Developer',
      company: 'DataFlow Inc.',
      location: 'Chicago, IL',
      type: 'Full-time',
      salary: { min: 95000, max: 125000 },
      description: 'Backend developer needed to work on scalable APIs and microservices architecture.',
      requirements: ['Python/Java', 'Database design', 'API development', 'Cloud services'],
      benefits: ['Remote options', 'Stock options', 'Health coverage', 'Learning stipend'],
      postedAt: '6 days ago',
      isBookmarked: false,
      matchPercentage: 85
    },
    {
      id: '8',
      title: 'UI/UX Developer',
      company: 'Creative Studio',
      location: 'Los Angeles, CA',
      type: 'Contract',
      salary: { min: 80000, max: 100000 },
      description: 'Creative UI/UX developer to work on user interface design and implementation.',
      requirements: ['UI/UX design', 'React/Vue', 'Design tools', 'Prototyping'],
      benefits: ['Creative freedom', 'Portfolio projects', 'Flexible hours', 'Design tools'],
      postedAt: '1 week ago',
      isBookmarked: false,
      matchPercentage: 72
    }
  ]);

  const searchSuggestions = useMemo(() => {
    if (!searchQuery || searchQuery.length < 2) return [];
    
    const suggestions = new Set<string>();
    
    // Add job titles that match
    allJobs.forEach(job => {
      if (job.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        suggestions.add(job.title);
      }
      if (job.company.toLowerCase().includes(searchQuery.toLowerCase())) {
        suggestions.add(job.company);
      }
      // Add matching requirements
      job.requirements.forEach(req => {
        if (req.toLowerCase().includes(searchQuery.toLowerCase())) {
          suggestions.add(req);
        }
      });
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [searchQuery, allJobs]);

  // Real-time filtering and sorting
  const filteredAndSortedJobs = useMemo(() => {
    let filtered = allJobs.filter(job => {
      // Search query filter
      const matchesSearch = !debouncedSearchQuery || 
        job.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        job.requirements.some(req => req.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));

      // Location filter
      const matchesLocation = !debouncedLocation || 
        job.location.toLowerCase().includes(debouncedLocation.toLowerCase());

      // Job type filter
      const matchesJobType = !filters.jobType || 
        job.type.toLowerCase() === filters.jobType.toLowerCase();

      // Salary range filter
      const matchesSalary = !filters.salaryRange || (() => {
        const [min, max] = filters.salaryRange.split('-').map(s => s.replace('+', ''));
        const minSalary = parseInt(min) * 1000;
        const maxSalary = max ? parseInt(max) * 1000 : Infinity;
        return job.salary.min >= minSalary && (maxSalary === Infinity || job.salary.max <= maxSalary);
      })();

      // Remote filter
      const matchesRemote = !filters.remote || job.type === 'Remote';

      return matchesSearch && matchesLocation && matchesJobType && matchesSalary && matchesRemote;
    });

    // Sort jobs
    switch (sortBy) {
      case 'date':
        filtered.sort((a, b) => {
          const dateA = new Date(a.postedAt.includes('day') ? Date.now() - parseInt(a.postedAt) * 24 * 60 * 60 * 1000 : Date.now() - 7 * 24 * 60 * 60 * 1000);
          const dateB = new Date(b.postedAt.includes('day') ? Date.now() - parseInt(b.postedAt) * 24 * 60 * 60 * 1000 : Date.now() - 7 * 24 * 60 * 60 * 1000);
          return dateB.getTime() - dateA.getTime();
        });
        break;
      case 'salary':
        filtered.sort((a, b) => b.salary.max - a.salary.max);
        break;
      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company));
        break;
      case 'match':
        filtered.sort((a, b) => b.matchPercentage - a.matchPercentage);
        break;
      default: // relevance
        filtered.sort((a, b) => b.matchPercentage - a.matchPercentage);
    }

    return filtered;
  }, [allJobs, debouncedSearchQuery, debouncedLocation, filters, sortBy]);

  const toggleBookmark = (jobId: string) => {
    const newBookmarked = new Set(bookmarkedJobs);
    if (newBookmarked.has(jobId)) {
      newBookmarked.delete(jobId);
    } else {
      newBookmarked.add(jobId);
    }
    setBookmarkedJobs(newBookmarked);
  };

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const getMatchColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100';
    if (percentage >= 80) return 'text-blue-600 bg-blue-100';
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Remote':
        return 'bg-green-100 text-green-800';
      case 'Full-time':
        return 'bg-blue-100 text-blue-800';
      case 'Part-time':
        return 'bg-purple-100 text-purple-800';
      case 'Contract':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm || !text) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-yellow-900 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Next Opportunity</h1>
        <p className="text-gray-600">Discover jobs that match your skills and preferences</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              
              {/* Search Suggestions */}
              {showSuggestions && (searchSuggestions.length > 0 || (!searchQuery && popularSearches.length > 0)) && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 mt-1">
                  {!searchQuery ? (
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">Popular searches</p>
                      <div className="flex flex-wrap gap-2">
                        {popularSearches.map((search, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              setSearchQuery(search);
                              setShowSuggestions(false);
                            }}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="py-2">
                      {searchSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setSearchQuery(suggestion);
                            setShowSuggestions(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center space-x-2"
                        >
                          <Search className="w-4 h-4 text-gray-400" />
                          <span>{suggestion}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="md:w-64 relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {location && (
                <button
                  onClick={() => setLocation('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Filters</h3>
                <button
                  onClick={() => setFilters({
                    jobType: '',
                    salaryRange: '',
                    experience: '',
                    remote: false
                  })}
                  className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                  <select
                    value={filters.jobType}
                    onChange={(e) => setFilters({...filters, jobType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Types</option>
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="remote">Remote</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                  <select
                    value={filters.salaryRange}
                    onChange={(e) => setFilters({...filters, salaryRange: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Any Salary</option>
                    <option value="50-75">$50k - $75k</option>
                    <option value="75-100">$75k - $100k</option>
                    <option value="100-150">$100k - $150k</option>
                    <option value="150+">$150k+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                  <select
                    value={filters.experience}
                    onChange={(e) => setFilters({...filters, experience: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Any Level</option>
                    <option value="entry">Entry Level</option>
                    <option value="mid">Mid Level</option>
                    <option value="senior">Senior Level</option>
                    <option value="lead">Lead/Principal</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.remote}
                      onChange={(e) => setFilters({...filters, remote: e.target.checked})}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Remote Only</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-gray-600">
            {isSearching ? (
              <span className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span>Searching...</span>
              </span>
            ) : (
              <>
                Showing <span className="font-semibold">{filteredAndSortedJobs.length}</span> jobs
                {debouncedSearchQuery && <span> for "<span className="font-semibold">{debouncedSearchQuery}</span>"</span>}
                {debouncedLocation && <span> in "<span className="font-semibold">{debouncedLocation}</span>"</span>}
              </>
            )}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="relevance">Sort by: Relevance</option>
            <option value="date">Sort by: Date Posted</option>
            <option value="salary">Sort by: Salary</option>
            <option value="company">Sort by: Company</option>
            <option value="match">Sort by: Match %</option>
          </select>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {filteredAndSortedJobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find more opportunities.
            </p>
          </div>
        ) : (
          filteredAndSortedJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                      {highlightSearchTerm(job.title, debouncedSearchQuery)}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(job.matchPercentage)}`}>
                      {job.matchPercentage}% match
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Building className="w-4 h-4" />
                      <span className="font-medium">{highlightSearchTerm(job.company, debouncedSearchQuery)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{job.postedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(job.type)}`}>
                      {job.type}
                    </span>
                    <div className="flex items-center space-x-1 text-green-600 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>{formatSalary(job.salary.min, job.salary.max)}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-2">{highlightSearchTerm(job.description, debouncedSearchQuery)}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requirements.slice(0, 4).map((req, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                        +{job.requirements.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-2 ml-4">
                  <button
                    onClick={() => toggleBookmark(job.id)}
                    className={`p-2 rounded-full transition-colors ${
                      bookmarkedJobs.has(job.id)
                        ? 'bg-red-100 text-red-600 hover:bg-red-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${bookmarkedJobs.has(job.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>50-200 employees</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>4.5 company rating</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <Briefcase className="w-4 h-4" />
                    <span>Apply Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          ))
        )}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
          Load More Jobs
        </button>
      </div>
    </div>
  );
};