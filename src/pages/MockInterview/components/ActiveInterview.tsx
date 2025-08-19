import { useState, useEffect, useRef } from "react";
import { WaveformVisualizer } from "./WaveformVisualizer";

interface Question {
  question: string;
  difficulty?: string;
}

interface ActiveInterviewProps {
  role: string;
  course: string;
  questions: Question[];
  onAutosave: (questionIndex: number, answer: string) => void;
  onFinish: () => void;
}

export default function ActiveInterview({
  role,
  course,
  questions,
  onAutosave,
  onFinish
}: ActiveInterviewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [audioStream, setAudioStream] = useState<MediaStream | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(120); // 2 minutes per question
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setAnswer("");
    setTimeRemaining(120);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    startTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentIndex]);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleNext(); // Auto-advance when time runs out
          return 120;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleNext = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    onAutosave(currentIndex, answer);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onFinish();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      onAutosave(currentIndex, answer);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    const utterance = new SpeechSynthesisUtterance(questions[currentIndex].question);
    utterance.onend = () => setIsPlaying(false);
    speechSynthesis.speak(utterance);
  };

  const handleRecordingStart = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setAudioStream(stream);
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const handleRecordingStop = () => {
    if (audioStream) {
      audioStream.getTracks().forEach(track => track.stop());
      setAudioStream(null);
    }
    setIsRecording(false);
    // In a real app, you would process the audio and convert to text
    setAnswer(prev => prev + " [Voice response recorded]");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#4338ca]">
          Active Interview – {role} ({course})
        </h2>
        <div className="text-right">
          <div className="text-sm text-gray-500">Time Remaining</div>
          <div className={`text-lg font-mono ${timeRemaining < 30 ? 'text-red-500' : 'text-gray-700'}`}>
            {formatTime(timeRemaining)}
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 border rounded-lg bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <p className="text-lg font-medium">
            Question {currentIndex + 1} of {questions.length}
          </p>
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            questions[currentIndex]?.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
            questions[currentIndex]?.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {questions[currentIndex]?.difficulty || "N/A"}
          </span>
        </div>
        <p className="text-gray-800 text-lg leading-relaxed">
          {questions[currentIndex]?.question}
        </p>
      </div>

      <div className="mb-4">
        <button
          onClick={handlePlay}
          disabled={isPlaying}
          className="bg-[#4338ca] text-white px-4 py-2 rounded hover:bg-[#312e81] disabled:opacity-50 mb-4"
        >
          {isPlaying ? "🔊 Playing..." : "🔊 Play Question"}
        </button>
      </div>

      <div className="mb-6">
        <WaveformVisualizer
          audioStream={audioStream}
          isRecording={isRecording}
          onRecordingStart={handleRecordingStart}
          onRecordingStop={handleRecordingStop}
        />
      </div>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full p-4 border rounded-lg mb-6 min-h-[120px] resize-y"
        placeholder="Type your answer here or use voice recording above..."
      />

      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        
        <div className="flex gap-2">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? 'bg-[#4338ca]' :
                index < currentIndex ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-[#9333ea] text-white px-4 py-2 rounded hover:bg-[#7e22ce]"
        >
          {currentIndex < questions.length - 1 ? "Next →" : "Finish Interview"}
        </button>
      </div>
    </div>
  );
}
