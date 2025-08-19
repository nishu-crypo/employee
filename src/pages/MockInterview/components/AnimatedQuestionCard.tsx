import React from "react";
import { motion } from "framer-motion";

interface AnimatedQuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
}

export const AnimatedQuestionCard: React.FC<AnimatedQuestionCardProps> = ({
  questionNumber,
  totalQuestions,
  question,
}) => {
  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="p-4 border rounded-lg bg-white shadow-sm"
    >
      <p className="text-sm text-gray-500 mb-1">
        Question {questionNumber} of {totalQuestions}
      </p>
      <h3 className="text-lg font-semibold text-gray-900">{question}</h3>
    </motion.div>
  );
};
