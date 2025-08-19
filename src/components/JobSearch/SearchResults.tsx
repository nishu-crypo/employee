import React from "react";
import { Search } from "lucide-react";
import { Job } from "../../types/job";
import { JobCard } from "./JobCard";

interface SearchResultsProps {
  jobs: Job[];
  isSearching: boolean;
  searchQuery: string;
  location: string;
  bookmarkedJobs: Set<string>;
  sortBy: string;
  onToggleBookmark: (jobId: string) => void;
  onSortChange: (sortBy: string) => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  jobs,
  isSearching,
  searchQuery,
  location,
  bookmarkedJobs,
  sortBy,
  onToggleBookmark,
  onSortChange,
}) => {
  return (
    <>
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
                Showing <span className="font-semibold">{jobs.length}</span>{" "}
                jobs
                {searchQuery && (
                  <span>
                    {" "}
                    for "<span className="font-semibold">{searchQuery}</span>"
                  </span>
                )}
                {location && (
                  <span>
                    {" "}
                    in "<span className="font-semibold">{location}</span>"
                  </span>
                )}
              </>
            )}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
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
        {jobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No jobs found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find more
              opportunities.
            </p>
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isBookmarked={bookmarkedJobs.has(job.id)}
              searchTerm={searchQuery}
              onToggleBookmark={onToggleBookmark}
            />
          ))
        )}
      </div>

      {/* Load More */}
      {jobs.length > 0 && (
        <div className="text-center mt-8">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            Load More Jobs
          </button>
        </div>
      )}
    </>
  );
};
