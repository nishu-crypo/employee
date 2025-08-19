import React, { useState } from "react";
import { motion } from "framer-motion";

interface JobDetails {
  title: string;
  department: string;
  location: string;
  type: string;
  skills: string[];
}

interface GeneratedJD {
  summary: string;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  benefits: string[];
  companyDescription: string;
}

export default function JobDescriptionGenerator() {
  const [promptText, setPromptText] = useState("");
  const [useAdvanced, setUseAdvanced] = useState(false);
  const [jobDetails, setJobDetails] = useState<JobDetails>({
    title: "",
    department: "",
    location: "",
    type: "",
    skills: [],
  });
  const [generatedJD, setGeneratedJD] = useState<GeneratedJD | null>(null);
  const [step, setStep] = useState<"input" | "generating" | "result">("input");

  const locations = ["Remote", "On-site", "Hybrid"];
  const departments = ["Engineering", "Marketing", "Sales", "Design", "HR"];
  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];

  const handleSkillChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setJobDetails({
      ...jobDetails,
      skills: e.target.value.split(",").map((s) => s.trim()),
    });
  };

  const generateJobDescription = async () => {
    setStep("generating");

    let finalPrompt = promptText;
    if (useAdvanced) {
      finalPrompt += `\n\n--- Job Details ---\n`;
      finalPrompt += `Title: ${jobDetails.title}\n`;
      finalPrompt += `Department: ${jobDetails.department}\n`;
      finalPrompt += `Location: ${jobDetails.location}\n`;
      finalPrompt += `Type: ${jobDetails.type}\n`;
      finalPrompt += `Skills: ${jobDetails.skills.join(", ")}\n`;
    }

    // Mock API Response for now
    setTimeout(() => {
      const mockJD: GeneratedJD = {
        summary: `**${jobDetails.title || "Job Role"}**\n\nWe are looking for a highly skilled professional to join our ${jobDetails.department || "team"} as a ${jobDetails.title || "Specialist"}.`,
        responsibilities: ["Lead development projects", "Collaborate with cross-functional teams"],
        requirements: ["3+ years of relevant experience", "Strong problem-solving skills"],
        qualifications: ["Bachelor’s degree in related field", "Proficiency in React & TypeScript"],
        benefits: ["Health insurance", "Flexible working hours"],
        companyDescription: "We are a forward-thinking company passionate about innovation and excellence."
      };

      setGeneratedJD(mockJD);
      setStep("result");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          className="text-3xl font-bold text-[#4338ca] mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Job Description Generator
        </motion.h1>

        {/* Step: Input */}
        {step === "input" && (
          <motion.div
            className="space-y-6"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Prompt */}
            <motion.div
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
              className="bg-white border border-gray-300 rounded-lg p-4 shadow-md"
            >
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Describe the Job Role
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#9333ea] focus:outline-none"
                rows={4}
                placeholder="Example: Write a job description for a Senior React Developer..."
              />
            </motion.div>

            {/* Advanced Mode Toggle */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="advanced-mode"
                checked={useAdvanced}
                onChange={() => setUseAdvanced(!useAdvanced)}
                className="mr-2"
              />
              <label htmlFor="advanced-mode" className="text-sm text-gray-700">
                Enable Advanced Options
              </label>
            </div>

            {/* Advanced Fields */}
            {useAdvanced && (
              <motion.div
                className="space-y-4 border border-gray-200 rounded-lg p-4 bg-gray-50 shadow-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <select
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={jobDetails.title}
                  onChange={(e) => setJobDetails({ ...jobDetails, title: e.target.value })}
                >
                  <option value="">Select Job Title</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                </select>

                <select
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={jobDetails.department}
                  onChange={(e) => setJobDetails({ ...jobDetails, department: e.target.value })}
                >
                  <option value="">Select Department</option>
                  {departments.map((dep) => (
                    <option key={dep} value={dep}>
                      {dep}
                    </option>
                  ))}
                </select>

                <select
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={jobDetails.location}
                  onChange={(e) => setJobDetails({ ...jobDetails, location: e.target.value })}
                >
                  <option value="">Select Location</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>

                <select
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={jobDetails.type}
                  onChange={(e) => setJobDetails({ ...jobDetails, type: e.target.value })}
                >
                  <option value="">Select Job Type</option>
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Skills (comma separated)"
                  onChange={handleSkillChange}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </motion.div>
            )}

            {/* Generate Button */}
            <motion.button
              onClick={generateJobDescription}
              className="bg-[#4338ca] hover:bg-[#9333ea] text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Generate Job Description
            </motion.button>
          </motion.div>
        )}

        {/* Step: Generating */}
        {step === "generating" && (
          <div className="text-center py-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="rounded-full h-12 w-12 border-4 border-[#9333ea] border-t-transparent mx-auto mb-4"
            />
            <p className="text-gray-600">Generating job description...</p>
          </div>
        )}

        {/* Step: Result */}
        {step === "result" && generatedJD && (
          <motion.div
            className="bg-white border border-gray-200 shadow-lg rounded-lg p-8 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-[#4338ca]">📄 Job Description</h2>

            <div className="prose max-w-none">
              <p>{generatedJD.summary}</p>

              <h3 className="text-[#9333ea] font-semibold">Responsibilities</h3>
              <ul>
                {generatedJD.responsibilities.map((res, idx) => (
                  <li key={idx}>{res}</li>
                ))}
              </ul>

              <h3 className="text-[#9333ea] font-semibold">Requirements</h3>
              <ul>
                {generatedJD.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>

              <h3 className="text-[#9333ea] font-semibold">Qualifications</h3>
              <ul>
                {generatedJD.qualifications.map((qual, idx) => (
                  <li key={idx}>{qual}</li>
                ))}
              </ul>

              <h3 className="text-[#9333ea] font-semibold">Benefits</h3>
              <ul>
                {generatedJD.benefits.map((ben, idx) => (
                  <li key={idx}>{ben}</li>
                ))}
              </ul>

              <h3 className="text-[#9333ea] font-semibold">Company Description</h3>
              <p>{generatedJD.companyDescription}</p>
            </div>

            <button
              onClick={() => setStep("input")}
              className="bg-[#4338ca] hover:bg-[#9333ea] text-white font-semibold px-6 py-3 rounded-lg"
            >
              Generate Another
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
