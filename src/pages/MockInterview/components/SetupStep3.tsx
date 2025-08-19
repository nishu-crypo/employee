import React from "react";

interface Props {
  onNext: () => void;
  onBack: () => void;
  language: string;
  setLanguage: (lang: string) => void;
  videoEnabled: boolean;
  setVideoEnabled: (enabled: boolean) => void;
}

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
];

export default function SetupStep3({
  onNext,
  onBack,
  language,
  setLanguage,
  videoEnabled,
  setVideoEnabled,
}: Props) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-2">Language & Settings</h2>
      <p className="text-gray-500 mb-6">Choose your preferred interview language and settings</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLanguage(l.code)}
            className={`border-2 rounded-xl p-4 flex flex-col items-center ${
              language === l.code ? "border-purple-500 bg-purple-50" : "border-gray-200"
            }`}
          >
            <span className="text-2xl">{l.flag}</span>
            <span className="mt-2 font-semibold">{l.name}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={videoEnabled}
          onChange={(e) => setVideoEnabled(e.target.checked)}
          id="video"
          className="w-5 h-5"
        />
        <label htmlFor="video" className="text-gray-700">Enable Video Recording (for body language analysis)</label>
      </div>
      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="px-6 py-3 border border-gray-300 rounded-xl">← Back</button>
        <button
          disabled={!language}
          onClick={onNext}
          className="px-6 py-3 bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white rounded-xl disabled:opacity-50"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
