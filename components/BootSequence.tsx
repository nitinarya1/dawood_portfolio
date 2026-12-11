"use client";

import { useEffect, useState } from "react";
import { career, profile } from "@/data/profile";

const LINES = [
  "TEMPORAL VARIANCE ARCHIVE · TERMINAL 07",
  "> LINKING TO SACRED TIMELINE ................ OK",
  `> SCANNING FOR NEXUS EVENTS ................. ${career.length} FOUND`,
  "> LOCATING INFINITY STONES .................. 6/6",
  `> RETRIEVING VARIANT FILE ${profile.timelineRef} ...... OK`,
  `> VARIANT: ${profile.name.toUpperCase()}`,
  "> STATUS: ACTIVE ON TWO TIMELINES. NOT PRUNED.",
];

/**
 * A short terminal boot shown once per browser session.
 * The pre-paint script in layout.tsx decides whether it runs (html[data-boot="on"]),
 * so returning visitors and reduced-motion users never see it.
 */
export default function BootSequence() {
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-boot") !== "on") return;

    let done = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      setLeaving(true);
      try {
        sessionStorage.setItem("sda-boot", "1");
      } catch {}
      timers.push(setTimeout(() => root.removeAttribute("data-boot"), 450));
    };

    LINES.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), 160 + i * 190)));
    timers.push(setTimeout(finish, 160 + LINES.length * 190 + 650));

    const skip = () => finish();
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <div className={`boot ${leaving ? "boot-out" : ""}`} aria-hidden>
      <div className="boot-screen crt">
        {LINES.slice(0, shown).map((l, i) => (
          <p key={i} className={i === 0 ? "boot-head" : undefined}>
            {l}
          </p>
        ))}
        {shown >= LINES.length && <p className="boot-ok">ACCESS GRANTED</p>}
        <span className="caret" />
      </div>
      <span className="boot-skip mono">Press any key to skip</span>
    </div>
  );
}
