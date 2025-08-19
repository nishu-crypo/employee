// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    LOGOUT: '/auth/logout',
  },
  JOBS: {
    GENERATE: '/jobs/generate',
    LIST: '/jobs',
  },
  RESUMES: {
    ANALYZE: '/resumes/analyze',
    SCORE: '/resumes/score',
  },
  QUESTIONS: {
    GENERATE: '/questions/generate',
  },
  TRANSCRIBE: '/transcribe',
};