import React from 'react';
import { JobSearch } from '../pages/Employee/JobSearch';

// Simple test component to verify real-time search
export const SearchTest: React.FC = () => {
  return (
    <div>
      <h2>Real-time Search Test</h2>
      <JobSearch />
    </div>
  );
};