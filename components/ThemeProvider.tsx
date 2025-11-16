"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = theme;
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);
      setScrollProgress(progress);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="relative min-h-screen">
        {/* Left rail: scroll + theme toggle */}
        <div className="pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-6 text-[10px] text-[var(--secondary)] sm:flex">
          <div className="flex flex-col items-center gap-2">
            <span className="tracking-[0.2em] uppercase">Scroll</span>
            <div className="h-20 w-px overflow-hidden rounded-full bg-black/10">
              <div
                className="w-full rounded-full bg-black/70 transition-all duration-300"
                style={{ height: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>

          <div className="pointer-events-auto flex flex-col items-center gap-2 bg-transparent px-2 py-2 text-[11px]">
            <label className="flex flex-col items-center gap-1 text-[10px] font-medium text-[var(--secondary)]">
              <span className="tracking-[0.2em] uppercase">Dark / Light</span>
              <input
                type="checkbox"
                className="theme-checkbox"
                checked={theme === "dark"}
                onChange={toggleTheme}
              />
            </label>
          </div>
        </div>

        {/* Right rail: socials label (static text for now) */}
        <div className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-6 text-[10px] text-[var(--secondary)] sm:flex">
          <span className="rotate-90 tracking-[0.2em] uppercase">
            Follow
          </span>
        </div>

        {children}
      </div>
    </ThemeContext.Provider>
  );
}
