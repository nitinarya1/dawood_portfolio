"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#timeline", label: "Timeline" },
  { href: "#universes", label: "Creative" },
  { href: "#skills", label: "Skills" },
  { href: "#cases", label: "Case Files" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container">
        <div className="nav-inner">
          <a href="#top" className="nav-logo" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt="" />
            DAWOOD
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-right">
            <ThemeToggle />
            <button
              className="icon-btn nav-burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-menu" aria-label="Mobile">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
