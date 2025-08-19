import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Download,
  Eye,
  Zap,
  Target,
  Award,
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  ExternalLink,
  Star,
  Users,
  Building
} from 'lucide-react';

interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: {
    min: number;
    max: number;
  };
  matchPercentage: number;
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  matchingSkills: string[];
  missingSkills: string[];
}

interface ResumeAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
  keywords: string[];
  sections: {
    contact: boolean;
    summary: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
  };
  recommendedJobs: JobRecommendation[];
}

export const AIResume: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowedTypes.includes(selectedFile.type)) {
      alert('Please upload a PDF, DOC, or DOCX file.');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
      alert('File size must be less than 10MB.');
      return;
    }

    setFile(selectedFile);
    // Automatically start analysis when file is uploaded
    analyzeResume(selectedFile);
  };

  const analyzeResume = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockAnalysis: ResumeAnalysis = {
        score: 87,
        strengths: [
          "Strong technical skills section with relevant technologies",
          "Clear work experience with quantified achievements",
          "Professional summary effectively highlights key qualifications",
          "Good use of action verbs and industry keywords"
        ],
        improvements: [
          "Add more specific metrics and numbers to achievements",
          "Include relevant certifications or training",
          "Optimize for ATS with better keyword density",
          "Consider adding a projects section to showcase work"
        ],
        keywords: [
          "React", "TypeScript", "Node.js", "AWS", "Python", 
          "JavaScript", "Git", "Agile", "REST API", "MongoDB"
        ],
        sections: {
          contact: true,
          summary: true,
          experience: true,
          education: true,
          skills: true
        },
        recommendedJobs: [
          {
            id: "1",
            title: "Senior React Developer",
            company: "TechCorp Solutions",
            location: "San Francisco, CA",
            type: "Full-time",
            salary: { min: 120000, max: 160000 },
            matchPercentage: 95,
            description: "Join our dynamic team to build cutting-edge web applications using React, TypeScript, and modern development practices.",
            requirements: ["React", "TypeScript", "Node.js", "AWS", "5+ years experience"],
            benefits: ["Health Insurance", "401k Match", "Remote Work", "Learning Budget"],
            postedAt: "2 days ago",
            matchingSkills: ["React", "TypeScript", "Node.js", "AWS", "JavaScript"],
            missingSkills: ["Docker", "GraphQL"]
          },
          {
            id: "2",
            title: "Full Stack Engineer",
            company: "InnovateLab",
            location: "Remote",
            type: "Remote",
            salary: { min: 100000, max: 140000 },
            matchPercentage: 88,
            description: "Work on exciting projects using modern tech stack. Perfect for developers who love both frontend and backend challenges.",
            requirements: ["JavaScript", "React", "Python", "MongoDB", "REST API"],
            benefits: ["Flexible Hours", "Stock Options", "Health Coverage", "Home Office Setup"],
            postedAt: "1 week ago",
            matchingSkills: ["React", "JavaScript", "Python", "MongoDB", "REST API"],
            missingSkills: ["Vue.js", "PostgreSQL"]
          },
          {
            id: "3",
            title: "Frontend Developer",
            company: "StartupXYZ",
            location: "New York, NY",
            type: "Full-time",
            salary: { min: 90000, max: 120000 },
            matchPercentage: 82,
            description: "Help us build the next generation of user interfaces. Great opportunity for growth in a fast-paced startup environment.",
            requirements: ["React", "TypeScript", "Git", "Agile", "3+ years experience"],
            benefits: ["Equity Package", "Unlimited PTO", "Catered Meals", "Learning Stipend"],
            postedAt: "3 days ago",
            matchingSkills: ["React", "TypeScript", "Git", "Agile"],
            missingSkills: ["Next.js", "Tailwind CSS"]
          },
          {
            id: "4",
            title: "Cloud Developer",
            company: "CloudTech Inc",
            location: "Austin, TX",
            type: "Full-time",
            salary: { min: 110000, max: 150000 },
            matchPercentage: 79,
            description: "Build scalable cloud solutions using AWS services. Perfect for developers passionate about cloud architecture.",
            requirements: ["AWS", "Node.js", "Python", "Docker", "Kubernetes"],
            benefits: ["Remote Friendly", "Professional Development", "Bonus Structure", "Health Benefits"],
            postedAt: "5 days ago",
            matchingSkills: ["AWS", "Node.js", "Python"],
            missingSkills: ["Docker", "Kubernetes", "Terraform"]
          }
        ]
      };
      
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
    }, 3000);
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const getSectionIcon = (hasSection: boolean) => {
    return hasSection ? (
      <CheckCircle className="w-5 h-5 text-green-500" />
    ) : (
      <AlertCircle className="w-5 h-5 text-red-500" />
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 80) return 'bg-blue-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Resume Analyzer</h1>
        <p className="text-gray-600">Get instant feedback and optimization suggestions for your resume</p>
      </div>

      {!analysis ? (
        <div className="space-y-6">
          {/* Upload Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Your Resume</h2>
              
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleChange}
                />
                
                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <div>
                    <p className="text-lg font-medium text-gray-900 mb-2">
                      {file ? file.name : 'Drop your resume here or click to browse'}
                    </p>
                    <p className="text-sm text-gray-500">
                      Supports PDF, DOC, DOCX files up to 10MB
                    </p>
                  </div>
                  
                  <button
                    onClick={onButtonClick}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Choose File
                  </button>
                </div>
              </div>

              {file && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={analyzeResume}
                    disabled={isAnalyzing}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Analyzing...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        <span>Analyze Resume</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">What You'll Get</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">ATS Optimization</h3>
                  <p className="text-sm text-gray-600">Ensure your resume passes Applicant Tracking Systems</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Score & Feedback</h3>
                  <p className="text-sm text-gray-600">Get a detailed score with actionable improvements</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Industry Insights</h3>
                  <p className="text-sm text-gray-600">Tailored suggestions based on your industry</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Analysis Results */
        <div className="space-y-6">
          {/* Score Overview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Resume Analysis Results</h2>
                <button
                  onClick={() => {
                    setAnalysis(null);
                    setFile(null);
                  }}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Analyze Another Resume
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                  <div className={`p-6 rounded-xl ${getScoreBgColor(analysis.score)} text-center`}>
                    <div className={`text-4xl font-bold ${getScoreColor(analysis.score)} mb-2`}>
                      {analysis.score}%
                    </div>
                    <p className="text-sm font-medium text-gray-700">Overall Score</p>
                  </div>
                </div>
                
                <div className="md:col-span-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-green-800">Strengths</span>
                      </div>
                      <p className="text-sm text-green-700">{analysis.strengths.length} areas of excellence</p>
                    </div>
                    
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                        <span className="font-semibold text-orange-800">Improvements</span>
                      </div>
                      <p className="text-sm text-orange-700">{analysis.improvements.length} suggestions for growth</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Strengths</h3>
                </div>
                <div className="space-y-3">
                  {analysis.strengths.map((strength, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-green-800">{strength}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Improvements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Areas for Improvement</h3>
                </div>
                <div className="space-y-3">
                  {analysis.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-orange-800">{improvement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section Analysis & Keywords */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Section Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Sections</h3>
                <div className="space-y-3">
                  {Object.entries(analysis.sections).map(([section, hasSection]) => (
                    <div key={section} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900 capitalize">{section}</span>
                      {getSectionIcon(hasSection)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Detected Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  These keywords help your resume get noticed by ATS systems and recruiters.
                </p>
              </div>
            </div>
          </div>

          {/* Job Recommendations */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Recommended Jobs</h3>
                    <p className="text-sm text-gray-600">Based on your resume analysis and skills</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {analysis.recommendedJobs.length} matches found
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {analysis.recommendedJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    {/* Job Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">{job.title}</h4>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            job.matchPercentage >= 90 ? 'bg-green-100 text-green-800' :
                            job.matchPercentage >= 80 ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {job.matchPercentage}% match
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center space-x-1">
                            <Building className="w-4 h-4" />
                            <span>{job.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{job.postedAt}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Job Details */}
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">{job.description}</p>

                    {/* Salary & Type */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1 text-green-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-medium text-sm">
                          ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}
                        </span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.type === 'Remote' ? 'bg-purple-100 text-purple-800' :
                        job.type === 'Full-time' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {job.type}
                      </span>
                    </div>

                    {/* Skills Match */}
                    <div className="mb-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Matching Skills</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {job.matchingSkills.slice(0, 4).map((skill) => (
                          <span key={skill} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                        {job.matchingSkills.length > 4 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{job.matchingSkills.length - 4} more
                          </span>
                        )}
                      </div>
                      
                      {job.missingSkills.length > 0 && (
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-orange-600" />
                            <span className="text-sm font-medium text-gray-900">Skills to Learn</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {job.missingSkills.slice(0, 3).map((skill) => (
                              <span key={skill} className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center space-x-2">
                        <ExternalLink className="w-4 h-4" />
                        <span>View Job</span>
                      </button>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                        Save
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* View More Jobs */}
              <div className="mt-6 text-center">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors font-medium flex items-center space-x-2 mx-auto">
                  <Briefcase className="w-4 h-4" />
                  <span>View All Recommended Jobs</span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Steps</h3>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Download Report</span>
                </button>
                <button className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                  <Eye className="w-4 h-4" />
                  <span>View Optimized Version</span>
                </button>
                <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <FileText className="w-4 h-4" />
                  <span>Get Professional Review</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};