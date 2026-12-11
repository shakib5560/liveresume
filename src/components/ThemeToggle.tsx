"use client";

import { useTransitionNavigation } from "@/components/TransitionProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTransitionNavigation();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-line bg-surface text-ink-secondary transition-colors hover:border-line-hover hover:bg-surface-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Moon
        size={16}
        strokeWidth={2}
        className={`absolute transition-all duration-200 ${
          theme === "dark"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-45 opacity-0"
        }`}
      />
      <Sun
        size={16}
        strokeWidth={2}
        className={`absolute transition-all duration-200 ${
          theme === "light"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 -rotate-45 opacity-0"
        }`}
      />
    </button>
  );
}
