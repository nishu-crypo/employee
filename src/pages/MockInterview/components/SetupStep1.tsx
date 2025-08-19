
interface Props {
  onNext: () => void;
  mode: string;
  setMode: (mode: string) => void;
}

export default function SetupStep1({ onNext, mode, setMode }: Props) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-2">Choose Interview Mode</h2>
      <p className="text-gray-500 mb-6">
        Select how you'd like to interact with the AI interviewer
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => setMode("voice")}
          className={`border-2 rounded-xl p-6 flex flex-col items-center gap-2 ${
            mode === "voice"
              ? "border-purple-500 bg-purple-50"
              : "border-gray-200"
          }`}
        >
          🎤 <span className="font-semibold">Voice Mode</span>
          <span className="text-sm text-gray-500">Speak naturally with AI</span>
        </button>
        <button
          onClick={() => setMode("chat")}
          className={`border-2 rounded-xl p-6 flex flex-col items-center gap-2 ${
            mode === "chat"
              ? "border-purple-500 bg-purple-50"
              : "border-gray-200"
          }`}
        >
          💬 <span className="font-semibold">Chat Mode</span>
          <span className="text-sm text-gray-500">Type your responses</span>
        </button>
      </div>
      <div className="flex justify-end mt-6">
        <button
          disabled={!mode}
          onClick={onNext}
          className="px-6 py-3 bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white rounded-xl disabled:opacity-50"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
