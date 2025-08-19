import { useState } from "react";
import { ResumeAnalysis, Job } from "../types";

export const useResumeAnalysis = () => {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeResume = async (file: File) => {
    setIsAnalyzing(true);

    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock recommended jobs based on analysis with match percentages
    const recommendedJobs: Job[] = [
      {
        id: "rec-1",
        title: "Senior React Developer",
        company: "TechFlow Inc.",
        location: "San Francisco, CA",
        type: "full-time",
        salary: { min: 130, max: 180 },
        description:
          "Join our team to build cutting-edge web applications using React, TypeScript, and modern development practices. Perfect match for your frontend expertise.",
        requirements: ["React", "TypeScript", "JavaScript", "Node.js", "Git"],
        benefits: ["Health Insurance", "Stock Options", "401k", "Remote Work"],
        postedAt: new Date("2024-01-20"),
        applied: false,
        matchPercentage: 94,
      },
      {
        id: "rec-2",
        title: "Frontend Team Lead",
        company: "DesignTech Solutions",
        location: "Austin, TX",
        type: "full-time",
        salary: { min: 140, max: 190 },
        description:
          "Lead a team of frontend developers while contributing to architecture decisions. Your leadership potential shines through your experience.",
        requirements: [
          "React",
          "TypeScript",
          "Team Leadership",
          "Architecture",
          "Mentoring",
        ],
        benefits: ["Health Insurance", "Stock Options", "Management Training"],
        postedAt: new Date("2024-01-18"),
        applied: false,
        matchPercentage: 67,
      },
      {
        id: "rec-3",
        title: "JavaScript Developer",
        company: "CodeCraft Studios",
        location: "Remote",
        type: "remote",
        salary: { min: 110, max: 150 },
        description:
          "Remote position focusing on JavaScript development across various projects. Your technical skills align perfectly with our needs.",
        requirements: ["JavaScript", "React", "Vue.js", "Node.js", "REST APIs"],
        benefits: ["Remote Work", "Flexible Schedule", "Equipment Allowance"],
        postedAt: new Date("2024-01-17"),
        applied: false,
        matchPercentage: 52,
      },
      {
        id: "rec-4",
        title: "Full Stack Engineer",
        company: "InnovateHub",
        location: "New York, NY",
        type: "full-time",
        salary: { min: 120, max: 160 },
        description:
          "Work on both frontend and backend systems using modern technologies. Your diverse skill set makes you an ideal candidate.",
        requirements: ["React", "Node.js", "Python", "AWS", "Docker"],
        benefits: ["Health Insurance", "Flexible Hours", "Learning Budget"],
        postedAt: new Date("2024-01-19"),
        applied: false,
        matchPercentage: 45,
      },
    ];

    // Sort jobs by match percentage in descending order
    recommendedJobs.sort(
      (a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0)
    );

    // Mock analysis results
    const mockAnalysis: ResumeAnalysis = {
      score: Math.floor(Math.random() * 30) + 70, // 70-99
      suggestions: [
        "Add more quantifiable achievements to your experience section",
        "Include relevant industry keywords to improve ATS compatibility",
        "Expand your skills section with technical proficiencies",
        "Consider adding a professional summary at the top",
        "Include more specific project details and outcomes",
      ],
      strengths: [
        "Well-structured layout with clear sections",
        "Strong educational background highlighted",
        "Good use of action verbs in experience descriptions",
        "Professional formatting and consistent styling",
        "Relevant work experience for target positions",
      ],
      sections: {
        experience: true,
        education: true,
        skills: Math.random() > 0.3,
        summary: Math.random() > 0.5,
      },
      keywords: [
        "JavaScript",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "AWS",
        "Docker",
        "Git",
        "Agile",
        "REST APIs",
        "GraphQL",
        "MongoDB",
      ],
      recommendedJobs,
    };

    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
  };

  return {
    analysis,
    isAnalyzing,
    analyzeResume,
  };
};
