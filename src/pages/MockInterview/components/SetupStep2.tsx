import React from "react";

interface Props {
  onNext: () => void;
  onBack: () => void;
  role: string;
  setRole: (role: string) => void;
  experience: string;
  setExperience: (exp: string) => void;
  company: string;
  setCompany: (company: string) => void;
}

const roles = [
  "Software Engineer",
  "Product Manager",
  "Data Scientist",
  "UX Designer",
  "Marketing Manager",
  "Sales Representative",
  "Business Analyst",
  "DevOps Engineer",
];

const experienceLevels = [
  "Entry Level (0-2 years)",
  "Mid Level (3-5 years)",
  "Senior Level (6-10 years)",
  "Lead/Principal (10+ years)",
];

export default function SetupStep2({
  onNext,
  onBack,
  role,
  setRole,
  experience,
  setExperience,
  company,
  setCompany,
}: Props) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-2">Role & Experience</h2>
      <p className="text-gray-500 mb-6">Tell us about the position you're preparing for</p>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Target Role</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`border-2 rounded-xl p-3 ${
                role === r ? "border-purple-500 bg-purple-50" : "border-gray-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Experience Level</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {experienceLevels.map((e) => (
            <button
              key={e}
              onClick={() => setExperience(e)}
              className={`border-2 rounded-xl p-3 ${
                experience === e ? "border-purple-500 bg-purple-50" : "border-gray-200"
              }`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Company (Optional)</h3>
        <input
          type="text"
          placeholder="e.g., Google, Microsoft, Startup"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border-2 border-gray-200 rounded-xl p-3"
        />
      </div>
      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="px-6 py-3 border border-gray-300 rounded-xl">← Back</button>
        <button
          disabled={!role || !experience}
          onClick={onNext}
          className="px-6 py-3 bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white rounded-xl disabled:opacity-50"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
