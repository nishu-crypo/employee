import React, { useEffect, useState } from "react";

interface SessionTimerProps {
  startTime: number;
  currentQuestion?: number;
  totalQuestions?: number;
  answeredQuestions?: number;
  onTick?: (elapsedSeconds: number) => void;
}

export const SessionTimer: React.FC<SessionTimerProps> = ({
  startTime,
  currentQuestion,
  totalQuestions,
  answeredQuestions,
  onTick,
}) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      setElapsed(seconds);
      if (onTick) onTick(seconds);
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime, onTick]);

  return (
    <div className="flex justify-between text-sm text-gray-500 mb-4">
      <span>Time: {elapsed}s</span>
      {totalQuestions !== undefined && currentQuestion !== undefined && (
        <span>
          Question {currentQuestion}/{totalQuestions}
        </span>
      )}
      {answeredQuestions !== undefined && (
        <span>Answered: {answeredQuestions}</span>
      )}
    </div>
  );
};
