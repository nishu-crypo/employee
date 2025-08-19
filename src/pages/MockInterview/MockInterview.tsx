import { useState } from "react";
import { 
  Mic, 
  MessageCircle, 
  Briefcase, 
  User, 
  Globe, 
  Video, 
  Play, 
  Pause, 
  RotateCcw,
  Sparkles,
  Brain,
  Target,
  Clock,
  Award,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Settings,
  Download,
  Share2
} from "lucide-react";

interface Question {
  question: string;
  difficulty?: string;
  category?: string;
}

export default function MockInterview() {
  const [step, setStep] = useState<number>(1);
  const [mode, setMode] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [language, setLanguage] = useState<string>("");
  const [videoEnabled, setVideoEnabled] = useState<boolean>(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(120);

  // Enhanced questions with categories
  const questions: Question[] = [
    { question: "Tell me about yourself and your professional background.", difficulty: "Easy", category: "Introduction" },
    { question: "Why are you interested in this specific role and our company?", difficulty: "Easy", category: "Motivation" },
    { question: "Describe a challenging technical project you worked on and how you overcame obstacles.", difficulty: "Medium", category: "Technical" },
    { question: "How do you handle working under tight deadlines and pressure?", difficulty: "Medium", category: "Behavioral" },
    { question: "Where do you see yourself in 5 years and how does this role fit into your career goals?", difficulty: "Easy", category: "Career Goals" },
    { question: "Describe a time when you had to work with a difficult team member.", difficulty: "Hard", category: "Teamwork" },
    { question: "What's your approach to learning new technologies or skills?", difficulty: "Medium", category: "Growth Mindset" }
  ];

  const roles = [
    { name: "Software Engineer", icon: "💻", color: "from-blue-500 to-blue-600" },
    { name: "Product Manager", icon: "📊", color: "from-green-500 to-green-600" },
    { name: "Data Scientist", icon: "📈", color: "from-purple-500 to-purple-600" },
    { name: "UX Designer", icon: "🎨", color: "from-pink-500 to-pink-600" },
    { name: "Marketing Manager", icon: "📢", color: "from-orange-500 to-orange-600" },
    { name: "DevOps Engineer", icon: "⚙️", color: "from-gray-500 to-gray-600" },
    { name: "Business Analyst", icon: "📋", color: "from-indigo-500 to-indigo-600" },
    { name: "Sales Representative", icon: "🤝", color: "from-red-500 to-red-600" }
  ];

  const experienceLevels = [
    { level: "Entry Level (0-2 years)", icon: "🌱", description: "New to the field" },
    { level: "Mid Level (3-5 years)", icon: "🌿", description: "Some experience" },
    { level: "Senior Level (6-10 years)", icon: "🌳", description: "Experienced professional" },
    { level: "Lead/Principal (10+ years)", icon: "🏆", description: "Leadership role" }
  ];

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
    { code: "ja", name: "日本語", flag: "🇯🇵" }
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  AI Mock Interview
                </h1>
                <p className="text-gray-600 text-lg">Practice with AI-powered interview simulation</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-xl px-4 py-2 shadow-sm">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div
                    key={s}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      s === step ? 'bg-blue-600 scale-125' :
                      s < step ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-600 ml-2">Step {step} of 5</span>
            </div>
          </div>
        </div>

        {/* Step 1: Interview Mode Selection */}
        {step === 1 && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Choose Your Interview Mode</h2>
              </div>
              <p className="text-blue-100 text-lg">Select how you'd like to interact with our AI interviewer</p>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => setMode("voice")}
                  className={`group relative overflow-hidden rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-xl ${
                    mode === "voice"
                      ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className={`p-4 rounded-2xl transition-all duration-300 ${
                      mode === "voice" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
                    }`}>
                      <Mic className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Voice Mode</h3>
                      <p className="text-gray-600">Speak naturally with AI interviewer</p>
                      <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                        <CheckCircle className="w-4 h-4" />
                        <span>Real-time speech analysis</span>
                      </div>
                    </div>
                  </div>
                  {mode === "voice" && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-6 h-6 text-blue-500" />
                    </div>
                  )}
                </button>

                <button
                  onClick={() => setMode("chat")}
                  className={`group relative overflow-hidden rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-xl ${
                    mode === "chat"
                      ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className={`p-4 rounded-2xl transition-all duration-300 ${
                      mode === "chat" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
                    }`}>
                      <MessageCircle className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Chat Mode</h3>
                      <p className="text-gray-600">Type your responses comfortably</p>
                      <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                        <CheckCircle className="w-4 h-4" />
                        <span>Text-based interaction</span>
                      </div>
                    </div>
                  </div>
                  {mode === "chat" && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-6 h-6 text-blue-500" />
                    </div>
                  )}
                </button>
              </div>
              <div className="flex justify-end mt-8">
                <button
                  disabled={!mode}
                  onClick={() => setStep(2)}
                  className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Role & Experience */}
        {step === 2 && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Briefcase className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Role & Experience</h2>
              </div>
              <p className="text-green-100 text-lg">Tell us about the position you're preparing for</p>
            </div>
            <div className="p-8 space-y-8">
              {/* Target Role */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Target Role</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {roles.map((r) => (
                    <button
                      key={r.name}
                      onClick={() => setRole(r.name)}
                      className={`group relative overflow-hidden rounded-xl border-2 p-4 transition-all duration-300 hover:shadow-lg ${
                        role === r.name
                          ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-2xl">{r.icon}</div>
                        <span className="text-sm font-semibold text-center">{r.name}</span>
                      </div>
                      {role === r.name && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Experience Level</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {experienceLevels.map((e) => (
                    <button
                      key={e.level}
                      onClick={() => setExperience(e.level)}
                      className={`group relative overflow-hidden rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg text-left ${
                        experience === e.level
                          ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-3xl">{e.icon}</div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{e.level}</h4>
                          <p className="text-sm text-gray-600">{e.description}</p>
                        </div>
                      </div>
                      {experience === e.level && (
                        <div className="absolute top-4 right-4">
                          <CheckCircle className="w-6 h-6 text-blue-500" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Target Company (Optional)</h3>
                <input
                  type="text"
                  placeholder="e.g., Google, Microsoft, Startup, etc."
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                />
              </div>

              <div className="flex justify-between">
                <button 
                  onClick={() => setStep(1)} 
                  className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
                <button
                  disabled={!role || !experience}
                  onClick={() => setStep(3)}
                  className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Language & Settings */}
        {step === 3 && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Settings className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Language & Settings</h2>
              </div>
              <p className="text-purple-100 text-lg">Customize your interview experience</p>
            </div>
            <div className="p-8 space-y-8">
              {/* Language Selection */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Interview Language</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code)}
                      className={`group relative overflow-hidden rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg ${
                        language === l.code
                          ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-3xl">{l.flag}</div>
                        <span className="font-semibold text-gray-900">{l.name}</span>
                      </div>
                      {language === l.code && (
                        <div className="absolute top-3 right-3">
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Settings */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-500 rounded-xl">
                      <Video className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Video Recording</h4>
                      <p className="text-sm text-gray-600">Enable for body language and presentation analysis</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={videoEnabled}
                      onChange={(e) => setVideoEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="flex justify-between">
                <button 
                  onClick={() => setStep(2)} 
                  className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
                <button
                  disabled={!language}
                  onClick={() => setStep(4)}
                  className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
                >
                  <span>Start Interview</span>
                  <Play className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Active Interview */}
        {step === 4 && (
          <div className="space-y-6">
            {/* Interview Header */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {role} Interview
                    </h2>
                    <p className="text-gray-600">{experience} • {company || "General"}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Time Remaining</div>
                  <div className={`text-2xl font-mono font-bold ${timeRemaining < 30 ? 'text-red-500' : 'text-gray-700'}`}>
                    {formatTime(timeRemaining)}
                  </div>
                </div>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-semibold">
                      Question {currentQuestion + 1} of {questions.length}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(questions[currentQuestion]?.difficulty || "")}`}>
                      {questions[currentQuestion]?.difficulty}
                    </span>
                  </div>
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                    {questions[currentQuestion]?.category}
                  </span>
                </div>
                <p className="text-xl leading-relaxed">
                  {questions[currentQuestion]?.question}
                </p>
              </div>
              
              {/* Answer Section */}
              <div className="p-6 space-y-6">
                {mode === "voice" ? (
                  <div className="text-center">
                    <button
                      onClick={() => setIsRecording(!isRecording)}
                      className={`p-8 rounded-full transition-all duration-300 ${
                        isRecording 
                          ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                          : "bg-blue-500 hover:bg-blue-600"
                      } text-white shadow-lg hover:shadow-xl`}
                    >
                      <Mic className="w-12 h-12" />
                    </button>
                    <p className="mt-4 text-gray-600">
                      {isRecording ? "Recording... Click to stop" : "Click to start recording"}
                    </p>
                  </div>
                ) : (
                  <textarea
                    value={answers[currentQuestion] || ""}
                    onChange={(e) => {
                      const newAnswers = [...answers];
                      newAnswers[currentQuestion] = e.target.value;
                      setAnswers(newAnswers);
                    }}
                    className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 resize-none"
                    placeholder="Type your answer here..."
                  />
                )}

                {/* Progress Indicators */}
                <div className="flex items-center justify-center space-x-2">
                  {questions.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentQuestion ? 'bg-blue-600 scale-125' :
                        index < currentQuestion ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                  <button
                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    disabled={currentQuestion === 0}
                    className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-all duration-200"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Previous</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      if (currentQuestion < questions.length - 1) {
                        setCurrentQuestion(currentQuestion + 1);
                      } else {
                        setStep(5);
                      }
                    }}
                    className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                  >
                    <span>{currentQuestion < questions.length - 1 ? "Next" : "Finish Interview"}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Interview Completion */}
        {step === 5 && (
          <div className="space-y-6">
            {/* Success Header */}
            <div className="text-center bg-white rounded-3xl shadow-xl border border-gray-100 p-12">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Interview Complete! 🎉</h2>
              <p className="text-xl text-gray-600">Here's your AI-generated performance analysis</p>
            </div>

            {/* Results Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Overall Score */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl text-white p-8">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-2">85%</div>
                  <div className="text-blue-100 text-lg font-medium mb-4">Overall Score</div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-white h-3 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
                  </div>
                  <p className="text-sm text-blue-100 mt-4">Above average performance!</p>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Performance Breakdown</h3>
                <div className="space-y-4">
                  {[
                    { name: "Communication", score: 88, color: "bg-blue-500" },
                    { name: "Technical Knowledge", score: 82, color: "bg-green-500" },
                    { name: "Problem Solving", score: 87, color: "bg-purple-500" },
                    { name: "Cultural Fit", score: 83, color: "bg-orange-500" }
                  ].map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 w-32">{category.name}</span>
                      <div className="flex-1 mx-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className={`${category.color} h-3 rounded-full transition-all duration-1000`}
                            style={{ width: `${category.score}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="font-bold text-gray-700 w-12">{category.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div className="bg-green-50 rounded-2xl border border-green-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-green-800">Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    "Clear and articulate communication",
                    "Strong problem-solving approach",
                    "Good use of specific examples",
                    "Professional demeanor throughout"
                  ].map((strength, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-green-800">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div className="bg-orange-50 rounded-2xl border border-orange-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Target className="w-8 h-8 text-orange-600" />
                  <h3 className="text-2xl font-bold text-orange-800">Areas for Improvement</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    "Provide more detailed technical examples",
                    "Practice concise answers for behavioral questions",
                    "Demonstrate more leadership experience",
                    "Ask more thoughtful questions about the role"
                  ].map((improvement, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Target className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span className="text-orange-800">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <button 
                onClick={() => {
                  setStep(1);
                  setMode("");
                  setRole("");
                  setExperience("");
                  setCompany("");
                  setLanguage("");
                  setVideoEnabled(false);
                  setAnswers([]);
                  setCurrentQuestion(0);
                }}
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Practice Again</span>
              </button>
              <button className="flex items-center space-x-2 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200">
                <Download className="w-5 h-5" />
                <span>Download Report</span>
              </button>
              <button className="flex items-center space-x-2 px-8 py-4 border-2 border-blue-500 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200">
                <Share2 className="w-5 h-5" />
                <span>Share Results</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
