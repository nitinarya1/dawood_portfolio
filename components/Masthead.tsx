"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Horns } from "./LokiArt";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#work", label: "Timeline" },
  { href: "#after-hours", label: "After Hours" },
  { href: "#skills", label: "Powers" },
  { href: "#cases", label: "Case Files" },
  { href: "#contact", label: "Contact" },
];

export default function Masthead() {
  const [open, setOpen] = useState(false);

  return (
    <header className="masthead">
      <div className="wrap masthead-row">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.photo} alt="" />
          <Horns size={40} className="logo-horns" />
          <span className="comic">{profile.shortName}</span>
        </a>

        <nav aria-label="Sections">
          <ul className="nav-links caps">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="masthead-right">
          <ThemeToggle />
          <a href="#contact" className="btn btn-yellow btn-sm hire-btn">
            Hire me
          </a>
          <button
            className="icon-btn burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav">
          <nav className="wrap caps" aria-label="Sections">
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
