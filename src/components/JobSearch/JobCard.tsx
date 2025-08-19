import React from 'react';
import {
  Clock,
  DollarSign,
  Building,
  Users,
  Star,
  ExternalLink,
  Heart,
  Briefcase,
  MapPin,
} from 'lucide-react';
import { Job } from '../../types/job';

interface JobCardProps {
  job: Job;
  isBookmarked: boolean;
  searchTerm: string;
  onToggleBookmark: (jobId: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isBookmarked,
  searchTerm,
  onToggleBookmark,
}) => {
  const formatSalary = (min: number, max: number) => {
    return `${(min / 1000).toFixed(0)}k - ${(max / 1000).toFixed(0)}k`;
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                {highlightSearchTerm(job.title, searchTerm)}
              </h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchColor(job.matchPercentage)}`}>
                {job.matchPercentage}% match
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-gray-600 mb-3">
              <div className="flex items-center space-x-1">
                <Building className="w-4 h-4" />
                <span className="font-medium">{highlightSearchTerm(job.company, searchTerm)}</span>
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

            <p className="text-gray-700 mb-4 line-clamp-2">{highlightSearchTerm(job.description, searchTerm)}</p>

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
              onClick={() => onToggleBookmark(job.id)}
              className={`p-2 rounded-full transition-colors ${
                isBookmarked
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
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
  );
};