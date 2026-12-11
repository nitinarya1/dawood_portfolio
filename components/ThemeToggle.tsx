"use client";

import { useEffect, useState } from "react";

type Theme = "day" | "night";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("night");

  useEffect(() => {
    // Sync with whatever the pre-paint script in layout.tsx chose.
    const t = setTimeout(() => setTheme((document.documentElement.getAttribute("data-theme") as Theme) || "night"));
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "day" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("sda-theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <button
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === "day" ? "Switch to the night theme" : "Switch to the day theme"}
      title={theme === "day" ? "Night: emerald & gold" : "Day: the time-office"}
    >
      {theme === "day" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
