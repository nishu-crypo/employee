import React from 'react';
import { Search, MapPin, X } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  location: string;
  showSuggestions: boolean;
  searchSuggestions: string[];
  popularSearches: string[];
  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onSearchFocus: () => void;
  onSearchBlur: () => void;
  onSuggestionClick: (suggestion: string) => void;
  onClearSearch: () => void;
  onClearLocation: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  location,
  showSuggestions,
  searchSuggestions,
  popularSearches,
  onSearchChange,
  onLocationChange,
  onSearchFocus,
  onSearchBlur,
  onSuggestionClick,
  onClearSearch,
  onClearLocation,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Job title, keywords, or company"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={onSearchFocus}
          onBlur={onSearchBlur}
          className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {searchQuery && (
          <button
            onClick={onClearSearch}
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
                      onClick={() => onSuggestionClick(search)}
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
                    onClick={() => onSuggestionClick(suggestion)}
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
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {location && (
          <button
            onClick={onClearLocation}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};