import React, { useState } from "react";

interface ChatInterfaceProps {
  onSubmitAnswer: (answer: string) => void;
  currentAnswer: string;
  isSubmitted: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  onSubmitAnswer,
  currentAnswer,
  isSubmitted,
}) => {
  const [answer, setAnswer] = useState(currentAnswer);

  const handleSubmit = () => {
    if (answer.trim()) {
      onSubmitAnswer(answer);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        disabled={isSubmitted}
        className="w-full border rounded-md p-2 text-sm"
        rows={4}
        placeholder="Type your answer here..."
      />
      <button
        onClick={handleSubmit}
        disabled={isSubmitted}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
      >
        Submit Answer
      </button>
    </div>
  );
};
