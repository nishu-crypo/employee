import React, { useState } from "react";
import {
  Upload,
  Trash2,
  FileText,
  BarChart2,
  Star,
  ChevronRight,
} from "lucide-react";

interface Resume {
  id: number;
  name: string;
  size: string;
  match: number;
  ats: number;
  skills: string[];
}

export default function ResumeScoringPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const uploadedResumes = Array.from(event.target.files).map((file, index) => ({
        id: Date.now() + index,
        name: file.name,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        match: Math.floor(Math.random() * 40) + 60, // fake analysis
        ats: Math.floor(Math.random() * 20) + 80,
        skills: ["React", "TypeScript", "Tailwind CSS", "GraphQL", "Jest"],
      }));
      setResumes((prev) => [...prev, ...uploadedResumes]);
    }
  };

  const removeResume = (id: number) => {
    setResumes(resumes.filter((resume) => resume.id !== id));
  };

  const openDetailedView = (resume: Resume) => {
    const newTab = window.open("", "_blank");
    if (newTab) {
      newTab.document.write(`
        <html>
          <head>
            <title>${resume.name} - Detailed Analysis</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #4338ca; }
              .tag { display: inline-block; padding: 5px 10px; margin: 5px; background: #9333ea; color: white; border-radius: 6px; }
            </style>
          </head>
          <body>
            <h1>Detailed Analysis - ${resume.name}</h1>
            <p><strong>File Size:</strong> ${resume.size}</p>
            <p><strong>Overall Match:</strong> ${resume.match}%</p>
            <p><strong>ATS Score:</strong> ${resume.ats}%</p>
            <p><strong>Skills:</strong></p>
            ${resume.skills.map((s) => `<span class="tag">${s}</span>`).join("")}
          </body>
        </html>
      `);
      newTab.document.close();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900">Resume Analysis & Scoring</h1>
      <p className="text-gray-500 mb-4">Upload multiple resumes to compare against job descriptions</p>

      {/* Upload Section */}
      <div className="flex items-center gap-4 mb-6">
        <label className="cursor-pointer bg-gradient-to-r from-[#9333ea] to-[#4338ca] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition">
          <Upload size={18} /> Upload Resumes
          <input type="file" multiple onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Resume Cards Grid */}
      {resumes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="text-purple-600" size={20} />
                    <h2 className="font-semibold text-gray-800">{resume.name}</h2>
                  </div>
                  <p className="text-xs text-gray-400">{resume.size}</p>
                </div>
                <button
                  onClick={() => removeResume(resume.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BarChart2 size={16} className="text-purple-500" /> Match:{" "}
                  <span className="font-bold">{resume.match}%</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star size={16} className="text-yellow-500" /> ATS Score:{" "}
                  <span className="font-bold">{resume.ats}%</span>
                </div>
                <div className="mt-2">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded mr-1 mb-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openDetailedView(resume)}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#9333ea] to-[#4338ca] text-white px-3 py-2 rounded-lg hover:opacity-90 transition"
              >
                View Details <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No resumes uploaded yet.</p>
      )}
    </div>
  );
}
