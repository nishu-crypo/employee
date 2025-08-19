import React from "react";
import { FeedbackData, InterviewResponse } from "../../../types/interview";

interface Props {
  feedback: FeedbackData;
  responses: InterviewResponse[];
  onRetry: () => void;
  onHome: () => void;
}

const CategoryCard: React.FC<{ title: string; score: number; feedback: string }> = ({ title, score, feedback }) => (
  <div className="p-4 border rounded-lg">
    <div className="flex justify-between items-center">
      <div className="font-semibold text-gray-800">{title}</div>
      <div className="text-lg font-bold text-[#4338ca]">{score}%</div>
    </div>
    <div className="text-sm text-gray-600 mt-2">{feedback}</div>
  </div>
);

export const AIFeedbackAnalysis: React.FC<Props> = ({ feedback, responses, onRetry, onHome }) => {
  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Feedback</h2>
          <p className="text-gray-500">Personalized analysis & next steps</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Overall</div>
          <div className="text-3xl font-bold text-[#9333ea]">{feedback.overallScore}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {Object.entries(feedback.categories).map(([k, v]) => (
          <CategoryCard key={k} title={k} score={v.score} feedback={v.feedback} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Strengths</h4>
          <ul className="list-disc list-inside text-gray-600">
            {feedback.strengths.map((s,i)=>(<li key={i}>{s}</li>))}
          </ul>
        </div>

        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Improvements</h4>
          <ul className="list-disc list-inside text-gray-600">
            {feedback.improvements.map((s,i)=>(<li key={i}>{s}</li>))}
          </ul>
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <button onClick={onRetry} className="px-4 py-2 bg-white border rounded-lg">Retry</button>
        <button onClick={onHome} className="px-4 py-2 bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white rounded-lg">Home</button>
      </div>
    </div>
  );
};
