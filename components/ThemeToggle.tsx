"use client";

import { useEffect, useState } from "react";

type Theme = "tva" | "variant";

/** Switches between the archive's amber terminals and the variant's green & gold. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("tva");

  useEffect(() => {
    const t = setTimeout(() => setTheme((document.documentElement.getAttribute("data-theme") as Theme) || "tva"));
    return () => clearTimeout(t);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "tva" ? "variant" : "tva";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("sda-theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <button
      className="theme-switch mono"
      onClick={toggle}
      aria-label={theme === "tva" ? "Switch to the green and gold variant palette" : "Switch to the amber archive palette"}
      title="Switch palette"
    >
      <span className={theme === "tva" ? "on" : ""}>Archive</span>
      <span className={theme === "variant" ? "on" : ""}>Variant</span>
    </button>
  );
}
