import { MockInterviewFeedback, MockInterviewSummary } from '../services/mockInterviewApi';

export const mockInterviewSummary: MockInterviewSummary = {
  totalInterviews: 12,
  averageScore: 78,
  recentFeedback: [
    {
      id: "interview_001",
      type: "technical",
      mode: "chat",
      overallScore: 85,
      strengths: [
        "Strong technical knowledge in algorithms",
        "Clear problem-solving approach",
        "Good code structure and organization"
      ],
      improvements: [
        "Work on explaining time complexity",
        "Practice system design concepts"
      ],
      categories: {
        technical: { score: 88, feedback: "Excellent coding skills" },
        communication: { score: 82, feedback: "Clear explanations" },
        behavioral: { score: 75, feedback: "Good examples provided" },
        problemSolving: { score: 90, feedback: "Systematic approach" }
      },
      nextSteps: [
        "Practice system design questions",
        "Review time complexity analysis"
      ],
      questionsAsked: 8,
      duration: "45 minutes",
      responses: [],
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z"
    }
  ],
  improvementTrends: [
    { category: "technical", trend: "up", change: 5 },
    { category: "communication", trend: "stable", change: 0 },
    { category: "behavioral", trend: "up", change: 3 }
  ],
  recommendations: [
    "Focus on system design practice",
    "Work on behavioral question structure",
    "Continue technical skill development"
  ]
};

export const mockInterviewFeedback: MockInterviewFeedback = {
  id: "interview_002",
  type: "behavioral",
  mode: "voice",
  overallScore: 76,
  strengths: [
    "Clear communication and articulation of experiences",
    "Good use of specific examples from work history",
    "Professional demeanor throughout the interview",
    "Strong leadership examples provided"
  ],
  improvements: [
    "Use the STAR method more consistently",
    "Provide more quantifiable results",
    "Work on conciseness in responses",
    "Practice handling difficult questions"
  ],
  categories: {
    technical: { 
      score: 70, 
      feedback: "Basic technical understanding, could benefit from deeper knowledge" 
    },
    communication: { 
      score: 85, 
      feedback: "Excellent verbal communication skills and clarity" 
    },
    behavioral: { 
      score: 80, 
      feedback: "Good examples but need more structure using STAR method" 
    },
    problemSolving: { 
      score: 72, 
      feedback: "Decent analytical approach, room for improvement in complex scenarios" 
    }
  },
  nextSteps: [
    "Practice STAR method for behavioral questions",
    "Prepare quantified achievements for each role",
    "Record practice sessions to improve delivery",
    "Take another mock interview in 2 weeks"
  ],
  questionsAsked: 10,
  duration: "38 minutes",
  responses: [
    {
      questionNumber: 1,
      question: "Tell me about a time when you had to work with a difficult team member.",
      answer: "In my previous role, I worked with a colleague who was resistant to change...",
      timestamp: Date.now() - 1000000,
      mode: "voice"
    },
    {
      questionNumber: 2,
      question: "Describe a situation where you had to meet a tight deadline.",
      answer: "Last year, we had a critical project that needed to be completed...",
      timestamp: Date.now() - 900000,
      mode: "voice"
    }
  ],
  createdAt: "2024-01-16T14:20:00Z",
  updatedAt: "2024-01-16T14:20:00Z"
};