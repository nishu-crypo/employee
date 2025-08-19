import React from "react";
import { Mic, Volume2, PauseCircle, SkipForward } from "lucide-react";

interface Props { onPause: ()=>void; onSkip: ()=>void; onEnd: ()=>void; recording: boolean; onToggleRecord: ()=>void; }
export const LiveControls: React.FC<Props> = ({ onPause, onSkip, onEnd, recording, onToggleRecord }) => {
  return (
    <div className="flex gap-2 items-center">
      <button onClick={onToggleRecord} className={`px-3 py-2 rounded-md ${recording ? "bg-red-500 text-white":"bg-gray-100"}`}><Mic /></button>
      <button onClick={onPause} className="px-3 py-2 bg-gray-100 rounded-md"><PauseCircle /></button>
      <button onClick={onSkip} className="px-3 py-2 bg-gray-100 rounded-md"><SkipForward /></button>
      <button onClick={onEnd} className="px-3 py-2 bg-red-500 text-white rounded-md">End</button>
    </div>
  );
};
