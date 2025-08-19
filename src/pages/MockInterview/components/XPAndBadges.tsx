import React, { useEffect, useState } from "react";

const XP_KEY = "mock:xp";
export const useXP = () => {
  const [xp, setXp] = useState<number>(() => Number(localStorage.getItem(XP_KEY) || 0));
  useEffect(() => { localStorage.setItem(XP_KEY, String(xp)); }, [xp]);
  return { xp, add: (n:number)=>setXp(x=>x+n), reset: ()=>setXp(0) };
};

export const Badges: React.FC<{ xp: number }> = ({ xp }) => {
  const badges = [
    { id: "starter", label: "Starter", req: 0 },
    { id: "consistent", label: "Consistent", req: 100 },
    { id: "expert", label: "Expert", req: 300 },
  ];
  return (
    <div className="flex gap-2 items-center">
      {badges.map(b => (
        <div key={b.id} className={`px-2 py-1 rounded-md text-sm ${xp >= b.req ? "bg-gradient-to-r from-[#4338ca] to-[#9333ea] text-white" : "bg-gray-100 text-gray-600"}`}>
          {b.label}
        </div>
      ))}
    </div>
  );
};
