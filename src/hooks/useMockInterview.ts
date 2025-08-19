import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

export interface MockInterviewResponse {
  questionNumber: number;
  question: string;
  answer: string;
  timestamp: number;
  mode: string;
  audioId?: string;
}

export interface MockInterviewFeedback {
  id: string;
  type: string;
  mode: string;
  overallScore: number;
  strengths: string[];
  improvements: string[];
  categories: {
    technical: {
      score: number;
      feedback: string;
    };
    communication: {
      score: number;
      feedback: string;
    };
    behavioral: {
      score: number;
      feedback: string;
    };
    problemSolving: {
      score: number;
      feedback: string;
    };
  };
  nextSteps: string[];
  questionsAsked: number;
  duration: string;
  responses: MockInterviewResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface MockInterviewSummary {
  totalInterviews: number;
  averageScore: number;
  recentFeedback: MockInterviewFeedback[];
  improvementTrends: {
    category: string;
    trend: 'up' | 'down' | 'stable';
    change: number;
  }[];
  recommendations: string[];
}

export interface SubmitInterviewRequest {
  interviewType: string;
  interviewMode: string;
  responses: MockInterviewResponse[];
  startTime: number;
  endTime: number;
}

export const useMockInterview = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<MockInterviewFeedback | null>(null);
  const [summary, setSummary] = useState<MockInterviewSummary | null>(null);
  const [history, setHistory] = useState<MockInterviewFeedback[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Get mock interview summary
  const fetchSummary = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const summaryData: MockInterviewSummary = {
        totalInterviews: 5,
        averageScore: 78,
        recentFeedback: [],
        improvementTrends: [
          { category: 'technical', trend: 'up', change: 5 },
          { category: 'communication', trend: 'stable', change: 0 },
          { category: 'behavioral', trend: 'up', change: 3 },
        ],
        recommendations: [
          'Practice system design questions',
          'Work on behavioral question structure',
          'Continue technical skill development',
        ],
      };
      
      setSummary(summaryData);
      return summaryData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch summary';
      setError(errorMessage);
      toast.error(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Get specific interview feedback
  const fetchFeedback = useCallback(async (interviewId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const feedbackData: MockInterviewFeedback = {
        id: interviewId,
        type: 'technical',
        mode: 'chat',
        overallScore: 78,
        strengths: [
          'Clear communication and articulation of technical concepts',
          'Strong problem-solving approach with structured thinking',
          'Good examples from previous work experience',
        ],
        improvements: [
          'Provide more specific metrics and quantifiable achievements',
          'Practice the STAR method for behavioral questions',
          'Improve technical depth in system design discussions',
        ],
        categories: {
          technical: { score: 82, feedback: 'Strong technical knowledge' },
          communication: { score: 75, feedback: 'Clear explanations' },
          behavioral: { score: 70, feedback: 'Good examples provided' },
          problemSolving: { score: 85, feedback: 'Systematic approach' },
        },
        nextSteps: [
          'Practice system design questions for 30 minutes daily',
          'Record yourself answering common behavioral questions',
          'Review STAR method and apply to your experience examples',
        ],
        questionsAsked: 8,
        duration: '35 minutes',
        responses: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setFeedback(feedbackData);
      return feedbackData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch feedback';
      setError(errorMessage);
      toast.error(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Submit mock interview for analysis
  const submitInterview = useCallback(async (
    interviewType: string,
    interviewMode: string,
    responses: MockInterviewResponse[],
    startTime: number
  ) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockFeedback = generateMockFeedback(responses, interviewType, interviewMode);
      setFeedback(mockFeedback);
      
      toast.success('Interview submitted successfully!');
      return { success: true, feedback: mockFeedback };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit interview';
      setError(errorMessage);
      toast.error(errorMessage);
      
      const mockFeedback = generateMockFeedback(responses, interviewType, interviewMode);
      setFeedback(mockFeedback);
      
      return { success: false, feedback: mockFeedback, error: errorMessage };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  // Get interview history
  const fetchHistory = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const historyData: MockInterviewFeedback[] = [
        {
          id: 'history_1',
          type: 'technical',
          mode: 'chat',
          overallScore: 78,
          strengths: ['Clear communication', 'Strong problem-solving'],
          improvements: ['More specific examples', 'Better time management'],
          categories: {
            technical: { score: 82, feedback: 'Strong technical knowledge' },
            communication: { score: 75, feedback: 'Clear explanations' },
            behavioral: { score: 70, feedback: 'Good examples provided' },
            problemSolving: { score: 85, feedback: 'Systematic approach' },
          },
          nextSteps: ['Practice system design', 'Work on behavioral questions'],
          questionsAsked: 8,
          duration: '35 minutes',
          responses: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      
      setHistory(historyData);
      return historyData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch history';
      setError(errorMessage);
      toast.error(errorMessage);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Delete interview record
  const deleteInterview = useCallback(async (interviewId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Interview deleted successfully!');
      // Remove from local state
      setHistory(prev => prev.filter(item => item.id !== interviewId));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete interview';
      setError(errorMessage);
      toast.error(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Generate mock feedback (for testing/offline use)
  const generateMockFeedback = useCallback((
    responses: MockInterviewResponse[],
    interviewType: string,
    interviewMode: string
  ): MockInterviewFeedback => {
    const answeredQuestions = responses.filter(r => r.answer !== "Skipped").length;
    const totalQuestions = responses.length;
    
    // Calculate base score based on completion rate
    const completionRate = answeredQuestions / totalQuestions;
    const baseScore = Math.floor(completionRate * 30) + 60; // 60-90 range
    
    const mockFeedback: MockInterviewFeedback = {
      id: `mock_${Date.now()}`,
      type: interviewType,
      mode: interviewMode,
      overallScore: baseScore + Math.floor(Math.random() * 10), // Add some randomness
      strengths: [
        "Clear communication and articulation of concepts",
        "Strong problem-solving approach with structured thinking",
        "Good examples from previous work experience",
        "Confident presentation and professional demeanor",
        "Effective use of technical terminology"
      ].slice(0, Math.min(4, answeredQuestions)),
      improvements: [
        "Provide more specific metrics and quantifiable achievements",
        "Practice the STAR method for behavioral questions",
        "Improve technical depth in system design discussions",
        "Work on reducing filler words during responses",
        "Better time management for complex problem-solving"
      ].slice(0, Math.max(2, 5 - answeredQuestions)),
      categories: {
        technical: {
          score: Math.floor(Math.random() * 25) + 70,
          feedback: "Strong technical knowledge with room for deeper system design understanding"
        },
        communication: {
          score: Math.floor(Math.random() * 20) + 70,
          feedback: "Clear speaker but could be more concise in responses"
        },
        behavioral: {
          score: Math.floor(Math.random() * 25) + 65,
          feedback: "Good examples but need more structure using STAR method"
        },
        problemSolving: {
          score: Math.floor(Math.random() * 20) + 75,
          feedback: "Excellent analytical thinking and logical approach"
        }
      },
      nextSteps: [
        "Practice system design questions for 30 minutes daily",
        "Record yourself answering common behavioral questions",
        "Review STAR method and apply to your experience examples",
        "Take another mock interview in 1 week to track progress",
        "Focus on specific technical areas identified as weak points"
      ],
      questionsAsked: totalQuestions,
      duration: `${Math.floor(Math.random() * 20) + 25} minutes`,
      responses: responses,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setFeedback(mockFeedback);
    return mockFeedback;
  }, []);

  // Clear current feedback
  const clearFeedback = useCallback(() => {
    setFeedback(null);
    setError(null);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // State
    isLoading,
    isSubmitting,
    feedback,
    summary,
    history,
    error,
    
    // Actions
    fetchSummary,
    fetchFeedback,
    submitInterview,
    fetchHistory,
    deleteInterview,
    generateMockFeedback,
    clearFeedback,
    clearError,
  };
};