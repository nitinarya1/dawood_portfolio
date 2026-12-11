"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Emblem } from "./art";
import ThemeToggle from "./ThemeToggle";
import { hhmmss, useIstTime } from "./useIstTime";

const LINKS = [
  { href: "#top", label: "Dossier" },
  { href: "#timeline", label: "Timeline" },
  { href: "#stones", label: "Stones" },
  { href: "#cases", label: "Case Files" },
  { href: "#contact", label: "Time Door" },
];

export default function Masthead() {
  const [open, setOpen] = useState(false);
  const now = useIstTime(1000);

  return (
    <header className="masthead">
      <div className="wrap masthead-row">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          <Emblem size={34} className="logo-mark" />
          <span className="logo-text">
            <b className="display">{profile.shortName.toUpperCase()}</b>
            <small className="mono">Variant file · {profile.timelineRef}</small>
          </span>
        </a>

        <nav aria-label="Sections" className="nav">
          <ul className="nav-links mono">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="masthead-right">
          <span className="clock crt" aria-label="Current time in Bengaluru">
            <i aria-hidden /> BLR {now ? hhmmss(now) : "--:--:--"}
          </span>
          <ThemeToggle />
          <button
            className="icon-btn burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav">
          <nav className="wrap mono" aria-label="Sections">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
