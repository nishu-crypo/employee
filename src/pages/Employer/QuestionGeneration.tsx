import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Copy,
  Download,
  Edit3,
  Trash2,
  MessageSquare,
  Code2,
  Brain,
  Users,
  Save,
  FileText,
  Settings,
  Sparkles,
  Target,
  Clock,
  CheckCircle,
  X,
  Search,
  Filter,
  RotateCcw,
  Share2,
} from "lucide-react";

type QuestionType =
  | "all"
  | "behavioral"
  | "technical"
  | "problem-solving"
  | "situational"
  | "leadership"
  | "communication"
  | "cultural-fit";

type DifficultyLevel = "easy" | "medium" | "hard";
type ExperienceLevel = "entry" | "mid" | "senior" | "executive";

interface JobDescription {
  id: string;
  title: string;
  department: string;
  level: ExperienceLevel;
  skills: string[];
  description: string;
}

interface Question {
  id: number;
  type: Exclude<QuestionType, "all">;
  text: string;
  difficulty: DifficultyLevel;
  estimatedTime: number; // in minutes
  followUpQuestions?: string[];
  tags: string[];
  isEditing?: boolean;
}

interface QuestionSet {
  id: string;
  name: string;
  jobTitle: string;
  questions: Question[];
  createdAt: Date;
  totalTime: number;
}

const jobDescriptions: JobDescription[] = [
  {
    id: "1",
    title: "Senior React Developer",
    department: "Engineering",
    level: "senior",
    skills: ["React", "TypeScript", "Node.js", "GraphQL", "AWS"],
    description:
      "Lead frontend development with React and modern web technologies",
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    level: "mid",
    skills: ["Product Strategy", "Analytics", "User Research", "Agile"],
    description: "Drive product vision and strategy for our core platform",
  },
  {
    id: "3",
    title: "UX Designer",
    department: "Design",
    level: "mid",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    description: "Create intuitive user experiences and design systems",
  },
  {
    id: "4",
    title: "DevOps Engineer",
    department: "Engineering",
    level: "senior",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
    description:
      "Build and maintain scalable infrastructure and deployment pipelines",
  },
  {
    id: "5",
    title: "Data Scientist",
    department: "Data",
    level: "mid",
    skills: ["Python", "Machine Learning", "SQL", "Statistics", "TensorFlow"],
    description: "Analyze data and build ML models to drive business insights",
  },
  {
    id: "6",
    title: "Frontend Developer",
    department: "Engineering",
    level: "entry",
    skills: ["JavaScript", "React", "CSS", "HTML", "Git"],
    description:
      "Develop responsive web applications with modern frontend technologies",
  },
  {
    id: "7",
    title: "Engineering Manager",
    department: "Engineering",
    level: "executive",
    skills: ["Leadership", "Team Management", "Technical Strategy", "Agile"],
    description: "Lead engineering teams and drive technical excellence",
  },
  {
    id: "8",
    title: "Marketing Manager",
    department: "Marketing",
    level: "mid",
    skills: ["Digital Marketing", "Analytics", "Content Strategy", "SEO"],
    description: "Develop and execute marketing strategies to drive growth",
  },
];

const questionTypeStyles: Record<
  Exclude<QuestionType, "all">,
  { color: string; bg: string; icon: JSX.Element; label: string }
> = {
  behavioral: {
    color: "#9333ea",
    bg: "#f3e8ff",
    icon: <MessageSquare size={16} />,
    label: "Behavioral",
  },
  technical: {
    color: "#ea580c",
    bg: "#fff7ed",
    icon: <Code2 size={16} />,
    label: "Technical",
  },
  "problem-solving": {
    color: "#16a34a",
    bg: "#ecfdf5",
    icon: <Brain size={16} />,
    label: "Problem Solving",
  },
  situational: {
    color: "#3b82f6",
    bg: "#eff6ff",
    icon: <Users size={16} />,
    label: "Situational",
  },
  leadership: {
    color: "#dc2626",
    bg: "#fef2f2",
    icon: <Target size={16} />,
    label: "Leadership",
  },
  communication: {
    color: "#059669",
    bg: "#ecfdf5",
    icon: <MessageSquare size={16} />,
    label: "Communication",
  },
  "cultural-fit": {
    color: "#7c3aed",
    bg: "#f5f3ff",
    icon: <Users size={16} />,
    label: "Cultural Fit",
  },
};

const difficultyColors = {
  easy: { color: "#16a34a", bg: "#ecfdf5" },
  medium: { color: "#ea580c", bg: "#fff7ed" },
  hard: { color: "#dc2626", bg: "#fef2f2" },
};

const QuestionGenerator: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [generated, setGenerated] = useState(false);
  const [selectedType, setSelectedType] = useState<QuestionType>("all");
  const [selectedJob, setSelectedJob] = useState<JobDescription | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<
    Exclude<QuestionType, "all">[]
  >(["behavioral", "technical", "problem-solving", "situational"]);
  const [questionCount, setQuestionCount] = useState(5);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("medium");
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [savedSets, setSavedSets] = useState<QuestionSet[]>([]);
  const [editingQuestion, setEditingQuestion] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const generateQuestionsForJob = (
    job: JobDescription,
    types: Exclude<QuestionType, "all">[],
    count: number
  ): Question[] => {
    const questionBank: Record<
      string,
      Record<Exclude<QuestionType, "all">, Question[]>
    > = {
      "Senior React Developer": {
        behavioral: [
          {
            id: 1,
            type: "behavioral",
            text: "Tell me about a time when you had to mentor a junior developer. How did you approach it?",
            difficulty: "medium",
            estimatedTime: 5,
            tags: ["mentoring", "leadership"],
            followUpQuestions: [
              "What challenges did you face?",
              "How did you measure their progress?",
            ],
          },
          {
            id: 2,
            type: "behavioral",
            text: "Describe a situation where you had to make a technical decision under pressure.",
            difficulty: "hard",
            estimatedTime: 7,
            tags: ["decision-making", "pressure"],
            followUpQuestions: [
              "What was the outcome?",
              "What would you do differently?",
            ],
          },
        ],
        technical: [
          {
            id: 3,
            type: "technical",
            text: "How would you optimize a React application that's experiencing performance issues?",
            difficulty: "hard",
            estimatedTime: 10,
            tags: ["react", "performance", "optimization"],
            followUpQuestions: [
              "What tools would you use to identify bottlenecks?",
              "How would you measure improvement?",
            ],
          },
          {
            id: 4,
            type: "technical",
            text: "Explain the concept of React hooks and when you would use useState vs useEffect.",
            difficulty: "medium",
            estimatedTime: 8,
            tags: ["react", "hooks", "state-management"],
            followUpQuestions: [
              "What are the rules of hooks?",
              "How do you handle side effects?",
            ],
          },
        ],
        "problem-solving": [
          {
            id: 5,
            type: "problem-solving",
            text: "How would you approach debugging a complex issue in a large React codebase?",
            difficulty: "hard",
            estimatedTime: 8,
            tags: ["debugging", "problem-solving"],
            followUpQuestions: [
              "What tools would you use?",
              "How would you prevent similar issues?",
            ],
          },
        ],
        situational: [
          {
            id: 6,
            type: "situational",
            text: "If you discovered a critical security vulnerability in production, how would you handle it?",
            difficulty: "hard",
            estimatedTime: 6,
            tags: ["security", "crisis-management"],
            followUpQuestions: [
              "Who would you notify first?",
              "How would you communicate with stakeholders?",
            ],
          },
        ],
        leadership: [
          {
            id: 7,
            type: "leadership",
            text: "How do you handle disagreements about technical architecture decisions within your team?",
            difficulty: "medium",
            estimatedTime: 6,
            tags: ["leadership", "conflict-resolution"],
            followUpQuestions: [
              "Can you give a specific example?",
              "How do you ensure team buy-in?",
            ],
          },
        ],
        communication: [
          {
            id: 8,
            type: "communication",
            text: "How do you explain complex technical concepts to non-technical stakeholders?",
            difficulty: "medium",
            estimatedTime: 5,
            tags: ["communication", "stakeholder-management"],
            followUpQuestions: [
              "Can you give an example?",
              "How do you ensure understanding?",
            ],
          },
        ],
        "cultural-fit": [
          {
            id: 9,
            type: "cultural-fit",
            text: "What motivates you to write clean, maintainable code?",
            difficulty: "easy",
            estimatedTime: 4,
            tags: ["culture", "code-quality"],
            followUpQuestions: [
              "How do you define clean code?",
              "What practices do you follow?",
            ],
          },
        ],
      },
      "Product Manager": {
        behavioral: [
          {
            id: 10,
            type: "behavioral",
            text: "Tell me about a time when you had to pivot a product strategy based on user feedback.",
            difficulty: "medium",
            estimatedTime: 6,
            tags: ["product-strategy", "user-feedback"],
            followUpQuestions: [
              "How did you gather the feedback?",
              "What was the impact of the pivot?",
            ],
          },
        ],
        technical: [
          {
            id: 11,
            type: "technical",
            text: "How do you prioritize features in a product roadmap?",
            difficulty: "medium",
            estimatedTime: 7,
            tags: ["prioritization", "roadmap"],
            followUpQuestions: [
              "What frameworks do you use?",
              "How do you handle conflicting priorities?",
            ],
          },
        ],
        "problem-solving": [
          {
            id: 12,
            type: "problem-solving",
            text: "How would you approach launching a product in a new market with limited data?",
            difficulty: "hard",
            estimatedTime: 8,
            tags: ["market-entry", "data-analysis"],
            followUpQuestions: [
              "What research would you conduct?",
              "How would you measure success?",
            ],
          },
        ],
        situational: [
          {
            id: 13,
            type: "situational",
            text: "If engineering says a feature will take 6 months but business wants it in 2 months, how do you handle it?",
            difficulty: "medium",
            estimatedTime: 5,
            tags: ["stakeholder-management", "negotiation"],
            followUpQuestions: [
              "How do you find compromise?",
              "What if no compromise is possible?",
            ],
          },
        ],
        leadership: [
          {
            id: 14,
            type: "leadership",
            text: "How do you align cross-functional teams around a product vision?",
            difficulty: "medium",
            estimatedTime: 6,
            tags: ["leadership", "vision-alignment"],
            followUpQuestions: [
              "What challenges have you faced?",
              "How do you maintain alignment over time?",
            ],
          },
        ],
        communication: [
          {
            id: 15,
            type: "communication",
            text: "How do you communicate product decisions to different stakeholder groups?",
            difficulty: "medium",
            estimatedTime: 5,
            tags: ["communication", "stakeholder-management"],
            followUpQuestions: [
              "How do you tailor your message?",
              "How do you handle pushback?",
            ],
          },
        ],
        "cultural-fit": [
          {
            id: 16,
            type: "cultural-fit",
            text: "What's your approach to balancing user needs with business objectives?",
            difficulty: "medium",
            estimatedTime: 5,
            tags: ["user-focus", "business-alignment"],
            followUpQuestions: [
              "Can you give an example?",
              "How do you measure success?",
            ],
          },
        ],
      },
    };

    // Get questions for the job or use generic ones
    const jobQuestions =
      questionBank[job.title] || questionBank["Senior React Developer"];

    let allQuestions: Question[] = [];
    types.forEach((type) => {
      if (jobQuestions[type]) {
        allQuestions = [...allQuestions, ...jobQuestions[type]];
      }
    });

    // Shuffle and return requested count
    const shuffled = allQuestions.sort(() => 0.5 - Math.random());
    return shuffled
      .slice(0, count)
      .map((q, index) => ({ ...q, id: Date.now() + index }));
  };

  const handleGenerate = async () => {
    if (!selectedJob) return;

    setIsGenerating(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const generatedQuestions = generateQuestionsForJob(
      selectedJob,
      selectedTypes,
      questionCount
    );
    setQuestions(generatedQuestions);
    setGenerated(true);
    setIsGenerating(false);
  };

  const handleDelete = (id: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleEdit = (id: number, newText: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, text: newText } : q))
    );
    setEditingQuestion(null);
    setEditText("");
  };

  const startEdit = (question: Question) => {
    setEditingQuestion(question.id);
    setEditText(question.text);
  };

  const cancelEdit = () => {
    setEditingQuestion(null);
    setEditText("");
  };

  const handleAddCustom = () => {
    const newQuestion: Question = {
      id: Date.now(),
      type: "behavioral",
      text: "Enter your custom question here...",
      difficulty: "medium",
      estimatedTime: 5,
      tags: ["custom"],
      isEditing: true,
    };
    setQuestions((prev) => [...prev, newQuestion]);
    setEditingQuestion(newQuestion.id);
    setEditText(newQuestion.text);
  };

  const handleCopyAll = () => {
    const allText = filteredQuestions
      .map(
        (q, index) =>
          `${index + 1}. [${questionTypeStyles[q.type].label}] ${q.text}`
      )
      .join("\n\n");
    navigator.clipboard.writeText(allText);
    alert("All questions copied to clipboard!");
  };

  const handleDownload = () => {
    const content = `Interview Questions - ${
      selectedJob?.title || "Generated Questions"
    }
Generated on: ${new Date().toLocaleDateString()}
Total Questions: ${filteredQuestions.length}
Estimated Time: ${filteredQuestions.reduce(
      (sum, q) => sum + q.estimatedTime,
      0
    )} minutes

${filteredQuestions
  .map(
    (q, index) => `
${index + 1}. [${
      questionTypeStyles[q.type].label
    } - ${q.difficulty.toUpperCase()}] 
${q.text}
Estimated Time: ${q.estimatedTime} minutes
Tags: ${q.tags.join(", ")}
${
  q.followUpQuestions
    ? `Follow-up Questions: ${q.followUpQuestions.join("; ")}`
    : ""
}
`
  )
  .join("\n---\n")}`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `interview-questions-${
      selectedJob?.title.replace(/\s+/g, "-").toLowerCase() || "generated"
    }.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const exportData = {
      jobTitle: selectedJob?.title,
      generatedAt: new Date().toISOString(),
      questions: filteredQuestions,
      totalTime: filteredQuestions.reduce((sum, q) => sum + q.estimatedTime, 0),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `interview-questions-${
      selectedJob?.title.replace(/\s+/g, "-").toLowerCase() || "generated"
    }.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSet = () => {
    if (!selectedJob) return;

    const newSet: QuestionSet = {
      id: Date.now().toString(),
      name: `${selectedJob.title} Interview Questions`,
      jobTitle: selectedJob.title,
      questions: filteredQuestions,
      createdAt: new Date(),
      totalTime: filteredQuestions.reduce((sum, q) => sum + q.estimatedTime, 0),
    };

    setSavedSets((prev) => [...prev, newSet]);
    alert("Question set saved successfully!");
  };

  const handleReset = () => {
    setQuestions([]);
    setGenerated(false);
    setSelectedJob(null);
    setSelectedTypes([
      "behavioral",
      "technical",
      "problem-solving",
      "situational",
    ]);
    setQuestionCount(5);
    setDifficulty("medium");
    setSearchTerm("");
  };

  const filteredQuestions =
    selectedType === "all"
      ? questions.filter(
          (q) =>
            searchTerm === "" ||
            q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
            q.tags.some((tag) =>
              tag.toLowerCase().includes(searchTerm.toLowerCase())
            )
        )
      : questions.filter(
          (q) =>
            q.type === selectedType &&
            (searchTerm === "" ||
              q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
              q.tags.some((tag) =>
                tag.toLowerCase().includes(searchTerm.toLowerCase())
              ))
        );

  const totalEstimatedTime = filteredQuestions.reduce(
    (sum, q) => sum + q.estimatedTime,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Sparkles className="text-purple-600" />
                AI Interview Question Generator
              </h1>
              <p className="text-gray-600 mt-2">
                Generate tailored interview questions for any role
              </p>
            </div>
            {generated && (
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <RotateCcw size={16} />
                Start Over
              </button>
            )}
          </div>
        </motion.div>

        {!generated ? (
          /* Configuration Panel */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Configure Your Interview
                </h2>
                <p className="text-gray-600">
                  Select job details and question preferences
                </p>
              </div>

              {/* Job Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Job Description
                </label>
                <div className="relative">
                  <select
                    value={selectedJob?.id || ""}
                    onChange={(e) => {
                      const job = jobDescriptions.find(
                        (j) => j.id === e.target.value
                      );
                      setSelectedJob(job || null);
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white text-gray-900 appearance-none cursor-pointer"
                  >
                    <option value="">Choose a job description...</option>
                    {jobDescriptions.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.title} - {job.department} ({job.level})
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Selected Job Details */}
                {selectedJob && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {selectedJob.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {selectedJob.department} Department
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          selectedJob.level === "entry"
                            ? "bg-green-100 text-green-800"
                            : selectedJob.level === "mid"
                            ? "bg-blue-100 text-blue-800"
                            : selectedJob.level === "senior"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {selectedJob.level.charAt(0).toUpperCase() +
                          selectedJob.level.slice(1)}{" "}
                        Level
                      </span>
                    </div>
                    <p className="text-gray-700 mb-3">
                      {selectedJob.description}
                    </p>
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">
                        Required Skills:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm border border-gray-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Question Configuration */}
              {selectedJob && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-6"
                >
                  {/* Question Types */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Question Types
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(
                        Object.keys(questionTypeStyles) as Exclude<
                          QuestionType,
                          "all"
                        >[]
                      ).map((type) => (
                        <label
                          key={type}
                          className="flex items-center space-x-3 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedTypes.includes(type)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedTypes((prev) => [...prev, type]);
                              } else {
                                setSelectedTypes((prev) =>
                                  prev.filter((t) => t !== type)
                                );
                              }
                            }}
                            className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                          />
                          <div className="flex items-center gap-2">
                            {questionTypeStyles[type].icon}
                            <span className="text-sm font-medium">
                              {questionTypeStyles[type].label}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Advanced Options */}
                  <div>
                    <button
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                    >
                      <Settings size={16} />
                      Advanced Options
                      <motion.div
                        animate={{ rotate: showAdvanced ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        ▼
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {showAdvanced && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Number of Questions
                            </label>
                            <select
                              value={questionCount}
                              onChange={(e) =>
                                setQuestionCount(Number(e.target.value))
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              {[3, 5, 8, 10, 15, 20].map((num) => (
                                <option key={num} value={num}>
                                  {num} questions
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Difficulty Level
                            </label>
                            <select
                              value={difficulty}
                              onChange={(e) =>
                                setDifficulty(e.target.value as DifficultyLevel)
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              <option value="easy">Easy</option>
                              <option value="medium">Medium</option>
                              <option value="hard">Hard</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Experience Level
                            </label>
                            <div className="text-sm text-gray-600 px-3 py-2 bg-gray-50 rounded-lg">
                              {selectedJob.level.charAt(0).toUpperCase() +
                                selectedJob.level.slice(1)}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Generate Button */}
                  <div className="text-center pt-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleGenerate}
                      disabled={selectedTypes.length === 0 || isGenerating}
                      className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Generating Questions...
                        </>
                      ) : (
                        <>
                          <Sparkles size={20} />
                          Generate {questionCount} Interview Questions
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          /* Results Panel */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Results Header */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                    <CheckCircle className="text-green-500" />
                    Generated Questions for {selectedJob?.title}
                  </h2>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FileText size={16} />
                      {filteredQuestions.length} questions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />~{totalEstimatedTime} minutes
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleAddCustom}
                    className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg transition-colors"
                  >
                    <Plus size={16} />
                    Add Custom
                  </button>
                  <button
                    onClick={handleCopyAll}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg transition-colors"
                  >
                    <Copy size={16} />
                    Copy All
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 hover:bg-purple-200 rounded-lg transition-colors"
                  >
                    <Download size={16} />
                    Export TXT
                  </button>
                  <button
                    onClick={handleExportJSON}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg transition-colors"
                  >
                    <Share2 size={16} />
                    Export JSON
                  </button>
                  <button
                    onClick={handleSaveSet}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 rounded-lg transition-colors"
                  >
                    <Save size={16} />
                    Save Set
                  </button>
                </div>
              </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search questions or tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Type Filters */}
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "all",
                      ...Object.keys(questionTypeStyles),
                    ] as QuestionType[]
                  ).map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedType === type
                          ? "bg-purple-600 text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {type !== "all" &&
                        questionTypeStyles[type as Exclude<QuestionType, "all">]
                          ?.icon}
                      {type === "all"
                        ? "All"
                        : questionTypeStyles[
                            type as Exclude<QuestionType, "all">
                          ]?.label}
                      <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">
                        {type === "all"
                          ? questions.length
                          : questions.filter((q) => q.type === type).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              <AnimatePresence>
                {filteredQuestions.map((question, index) => (
                  <motion.div
                    key={question.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        {/* Question Header */}
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full"
                            style={{
                              backgroundColor:
                                questionTypeStyles[question.type].bg,
                              color: questionTypeStyles[question.type].color,
                            }}
                          >
                            {questionTypeStyles[question.type].icon}
                            {questionTypeStyles[question.type].label}
                          </span>
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full"
                            style={{
                              backgroundColor:
                                difficultyColors[question.difficulty].bg,
                              color:
                                difficultyColors[question.difficulty].color,
                            }}
                          >
                            {question.difficulty.toUpperCase()}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock size={12} />
                            {question.estimatedTime}min
                          </span>
                        </div>

                        {/* Question Text */}
                        {editingQuestion === question.id ? (
                          <div className="space-y-3">
                            <textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                              rows={3}
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleEdit(question.id, editText)
                                }
                                className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                              >
                                Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="px-3 py-1 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors text-sm"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-gray-800 text-lg leading-relaxed mb-3">
                            {question.text}
                          </p>
                        )}

                        {/* Follow-up Questions */}
                        {question.followUpQuestions &&
                          question.followUpQuestions.length > 0 && (
                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                              <h4 className="text-sm font-medium text-gray-700 mb-2">
                                Follow-up Questions:
                              </h4>
                              <ul className="space-y-1">
                                {question.followUpQuestions.map(
                                  (followUp, idx) => (
                                    <li
                                      key={idx}
                                      className="text-sm text-gray-600"
                                    >
                                      • {followUp}
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}

                        {/* Tags */}
                        {question.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {question.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(question)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(question.id)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredQuestions.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No questions found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuestionGenerator;
