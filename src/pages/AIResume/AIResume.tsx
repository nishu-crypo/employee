import React, { useState, useRef } from "react";
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  MapPin,
  Building,
  DollarSign,
  Clock,
} from "lucide-react";
import { Card } from "../../components/UI/Card";
import { Button } from "../../components/UI/Button";
import { useResumeAnalysis } from "../../hooks/useResumeAnalysis";
import toast from "react-hot-toast";
import { Job } from "../../types";

export const AIResume: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { analysis, isAnalyzing, analyzeResume } = useResumeAnalysis();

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

    const droppedFile = e.dataTransfer.files?.[0];
    if (
      droppedFile &&
      (droppedFile.type === "application/pdf" ||
        droppedFile.name.endsWith(".pdf"))
    ) {
      setFile(droppedFile);
      toast.success("Resume uploaded successfully!");
    } else {
      toast.error("Please upload a PDF file");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      toast.success("Resume uploaded successfully!");
    }
  };

  const handleAnalyze = () => {
    if (file) {
      analyzeResume(file);
    }
  };

  const formatSalary = (min: number, max: number) => {
    const formatNumber = (num: number) => {
      if (num >= 1000) return `$${Math.round(num / 1000)}K`;
      return `$${num}`;
    };
    return `${formatNumber(min)} - ${formatNumber(max)}`;
  };

  const handleApplyToRecommended = (jobId: string, jobTitle: string) => {
    toast.success(`Applied to ${jobTitle}!`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            AI Resume Analyzer
          </h1>
          <p className="text-gray-600 mt-1">
            Get AI-powered insights to optimize your resume
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <Card className="p-8">
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-150 ${
            dragActive
              ? "border-primary-400 bg-primary-50 animate-glow"
              : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload
            className={`mx-auto h-12 w-12 mb-4 ${
              dragActive ? "text-primary-500" : "text-gray-400"
            }`}
          />
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-gray-900">
              {file ? file.name : "Upload your resume"}
            </h3>
            <p className="text-gray-600">
              Drag and drop your PDF resume here, or click to browse
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf"
            onChange={handleFileSelect}
          />
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => fileInputRef.current?.click()}
          >
            Choose File
          </Button>
        </div>

        {file && (
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium text-gray-900">
                {file.name}
              </span>
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="min-w-[120px]"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
            </Button>
          </div>
        )}
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resume Score */}
          <Card className="p-6" glass>
            <div className="text-center">
              <div
                className={`mx-auto w-20 h-20 rounded-full border-4 flex items-center justify-center text-2xl font-bold mb-4 ${
                  analysis.score >= 80
                    ? "border-green-500 text-green-600 bg-green-50"
                    : analysis.score >= 60
                    ? "border-yellow-500 text-yellow-600 bg-yellow-50"
                    : "border-red-500 text-red-600 bg-red-50"
                }`}
              >
                {analysis.score}%
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Resume Score
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {analysis.score >= 80
                  ? "Excellent!"
                  : analysis.score >= 60
                  ? "Good"
                  : "Needs Improvement"}
              </p>
            </div>
          </Card>

          {/* Sections Status */}
          <Card className="p-6" glass>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Resume Sections
            </h3>
            <div className="space-y-3">
              {Object.entries(analysis.sections).map(([section, completed]) => (
                <div
                  key={section}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {section.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  {completed ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Keywords */}
          <Card className="p-6" glass>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Key Skills Found
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords.slice(0, 8).map((keyword) => (
                <span
                  key={keyword}
                  className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Recommended Jobs */}
      {analysis?.recommendedJobs && analysis.recommendedJobs.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Recommended Jobs for You
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Based on your resume analysis and skills
              </p>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {analysis.recommendedJobs.slice(0, 4).map((job) => (
              <Card
                key={job.id}
                className="p-4 hover:shadow-lg transition-all duration-150 hover:-translate-y-0.5 border border-primary-100"
                hover
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer line-clamp-2">
                      {job.title}
                    </h4>
                    <div className="ml-2 flex flex-col items-end flex-shrink-0">
                      <span className="text-2xl font-bold text-gray-900 mb-1">
                        {job.matchPercentage}%
                      </span>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          job.matchPercentage >= 90
                            ? "bg-green-100 text-green-800"
                            : job.matchPercentage >= 60
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {job.matchPercentage >= 90
                          ? "Excellent Match"
                          : job.matchPercentage >= 60
                          ? "Moderate Match"
                          : "Poor Match"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Building className="w-3 h-3 mr-1" />
                      {job.company}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {job.location}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {formatSalary(job.salary.min, job.salary.max)}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {new Date(job.postedAt).toLocaleDateString()}
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm mb-3 line-clamp-2 flex-grow">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {job.requirements.slice(0, 3).map((req, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full font-medium"
                      >
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 3 && (
                      <span className="text-xs text-gray-500 self-center font-medium">
                        +{job.requirements.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <Button variant="outline" size="sm" className="flex-1">
                      Save
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() =>
                        handleApplyToRecommended(job.id, job.title)
                      }
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
