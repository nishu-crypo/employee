import React, { useEffect, useState } from "react";

interface WaveformVisualizerProps {
  audioStream: MediaStream | null;
  isRecording: boolean;
  onRecordingComplete?: (transcription: string, audioId?: string) => void;
  onRecordingStart?: () => void;
  onRecordingStop?: () => void;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  audioStream,
  isRecording,
  onRecordingComplete,
  onRecordingStart,
  onRecordingStop,
}) => {
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
        // Simulate audio level for visual feedback
        setAudioLevel(Math.random() * 100);
      }, 100);
    } else {
      setRecordingTime(0);
      setAudioLevel(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 10 / 60);
    const secs = Math.floor((seconds / 10) % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
      <div className="text-center">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Voice Response</h3>
          {isRecording && (
            <div className="mb-3">
              <div className="text-sm text-gray-600 mb-2">Recording: {formatRecordingTime(recordingTime)}</div>
              <div className="flex justify-center items-center gap-1">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 bg-blue-500 rounded transition-all duration-100 ${
                      audioLevel > i * 10 ? 'h-8' : 'h-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        
        {isRecording ? (
          <div className="space-y-3">
            <div className="flex justify-center">
              <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            </div>
            <button
              onClick={onRecordingStop}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              🛑 Stop Recording
            </button>
            <p className="text-sm text-gray-600">Speak clearly into your microphone</p>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              onClick={onRecordingStart}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              🎤 Start Voice Recording
            </button>
            <p className="text-sm text-gray-600">Click to record your voice response</p>
          </div>
        )}
      </div>
    </div>
  );
};
