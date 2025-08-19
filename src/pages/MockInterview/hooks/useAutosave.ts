import { useEffect, useRef } from "react";

export function useAutosave(key: string, valueProvider: () => any, interval = 5000) {
  const t = useRef<number | null>(null);
  useEffect(() => {
    t.current = window.setInterval(() => {
      try {
        const state = valueProvider();
        localStorage.setItem(key, JSON.stringify({ state, savedAt: new Date().toISOString() }));
      } catch (e) {}
    }, interval);
    return () => { if (t.current) clearInterval(t.current); };
  }, [key, valueProvider, interval]);
  const restore = () => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed.state ?? null;
    } catch {
      return null;
    }
  };
  return { restore };
}
