import React, { useEffect, useState } from "react";

export const DarkModeToggle: React.FC = () => {
  const [dark, setDark] = useState<boolean>(() => localStorage.getItem("mock:dark") === "1");
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark"); else root.classList.remove("dark");
    localStorage.setItem("mock:dark", dark ? "1" : "0");
  }, [dark]);
  return (
    <button onClick={() => setDark(d => !d)} className="px-3 py-2 border rounded-md">
      {dark ? "Light" : "Dark"}
    </button>
  );
};
