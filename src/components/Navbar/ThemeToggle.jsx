import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = ({
  isDarkHero = false,
  isSolidHeader = false,
  allowDarkTheme,
}) => {
  const useDarkTheme = allowDarkTheme ?? isSolidHeader;
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      type="button"
      onClick={() => setDarkMode((prev) => !prev)}
      aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
      title={darkMode ? "Switch to light theme" : "Switch to dark theme"}
      className={
        isDarkHero
          ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white shadow-sm transition-colors hover:bg-white/15"
          : useDarkTheme
          ? "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
          : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:bg-white"
      }
    >
      {darkMode ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
};

export default ThemeToggle;
