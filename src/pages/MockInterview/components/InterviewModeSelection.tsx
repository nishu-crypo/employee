import React, { useState } from "react";
import { Mic, MessageSquare, Zap } from "lucide-react";

interface Props {
  onStart: (mode: "voice" | "chat", difficulty: "easy" | "medium" | "hard", practiceOnly?: boolean) => void;
}

export const InterviewModeSelection: React.FC<Props> = ({ onStart }) => {
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [practiceOnly, setPracticeOnly] = useState(false);
  const cards = [
    { id: "voice", title: "Voice", desc: "Speak your answers naturally", icon: <Mic className="w-10 h-10 text-white" /> },
    { id: "chat", title: "Chat", desc: "Type structured answers", icon: <MessageSquare className="w-10 h-10 text-white" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-2">Choose Interview Mode</h2>
      <p className="text-center text-gray-500 mb-6">White background · primary gradient: #4338ca → #9333ea</p>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        {cards.map((c) => (
          <button
            key={c.id}
            onClick={() => onStart(c.id as "voice" | "chat", difficulty, practiceOnly)}
            className="group bg-gradient-to-br from-[#4338ca] to-[#9333ea] text-white p-6 rounded-2xl shadow-xl transform transition hover:scale-102"
          >
            <div className="flex gap-4 items-start">
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center">{c.icon}</div>
              <div className="text-left">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="text-sm opacity-90 mt-1">{c.desc}</p>
                <div className="mt-3 flex items-center gap-2 text-xs opacity-80">
                  <Zap className="w-4 h-4" />
                  <span>{difficulty.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mb-4">
        <div className="flex gap-2">
          <button onClick={() => setDifficulty("easy")} className={`px-4 py-2 rounded-full ${difficulty==="easy"?"bg-[#9333ea] text-white":"bg-gray-100 text-gray-700"}`}>Easy</button>
          <button onClick={() => setDifficulty("medium")} className={`px-4 py-2 rounded-full ${difficulty==="medium"?"bg-[#9333ea] text-white":"bg-gray-100 text-gray-700"}`}>Medium</button>
          <button onClick={() => setDifficulty("hard")} className={`px-4 py-2 rounded-full ${difficulty==="hard"?"bg-[#9333ea] text-white":"bg-gray-100 text-gray-700"}`}>Hard</button>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" checked={practiceOnly} onChange={() => setPracticeOnly(p => !p)} className="w-4 h-4" />
          Practice-only (no scoring)
        </label>
      </div>

      <p className="text-xs text-gray-500 text-center">Tip: Use "Voice" for spoken practice; "Chat" for typed answers and reflection.</p>
    </div>
  );
};
