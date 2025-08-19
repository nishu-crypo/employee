export interface InterviewResponse {
  questionNumber: number;
  question: string;
  answer: string;
  timestamp?: string;
  durationSeconds?: number;
  confidence?: number;
  keywords?: string[];
  skipped?: boolean;
}
export interface FeedbackCategory {
  score: number;
  feedback: string;
}
export interface FeedbackData {
  overallScore: number;
  categories: { [key: string]: FeedbackCategory };
  strengths: string[];
  improvements: string[];
  nextSteps: string[];
  keywordAnalysis?: { used: string[]; expected: string[] };
  duration?: string;
}
