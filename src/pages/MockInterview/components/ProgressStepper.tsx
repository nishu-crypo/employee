import React from "react";

interface Props { step: number; total: number; labels?: string[]; }
export const ProgressStepper: React.FC<Props> = ({ step, total, labels }) => {
  const pct = Math.round(((step - 1) / Math.max(1, total - 1)) * 100);
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
        <div>{labels?.[step - 1] ?? \`Step \${step} of \${total}\`}</div>
        <div>{pct}%</div>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full">
        <div style={{ width: pct + '%' }} className="h-2 rounded-full bg-gradient-to-r from-[#4338ca] to-[#9333ea] transition-all" />
      </div>
    </div>
  );
};
