"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LOG = [
  "Scanning the multiverse…",
  "Locating variant SDA…",
  "Syncing 9–5 timeline…",
  "Syncing after-hours timeline…",
  "Timelines stable. Welcome.",
];

/** Lets the hero know when to start its entrance animation. */
function markBooted() {
  (window as Window & { __booted?: boolean }).__booted = true;
  window.dispatchEvent(new Event("boot:done"));
}

export function useBooted() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if ((window as Window & { __booted?: boolean }).__booted) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener("boot:done", on);
    return () => window.removeEventListener("boot:done", on);
  }, []);
  return ready;
}

export default function BootLoader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("booted") === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setShow(false);
      markBooted();
      return;
    }
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 2200;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          markBooted();
          document.body.style.overflow = "";
          try {
            sessionStorage.setItem("booted", "1");
          } catch {}
        }, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  const line = LOG[Math.min(LOG.length - 1, Math.floor((count / 100) * LOG.length))];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="boot"
          exit={{ clipPath: "circle(0% at 50% 50%)", opacity: 0.6 }}
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="boot-inner">
            <div className="boot-rings">
              <span />
              <span />
              <span />
              <div className="boot-count">{count}</div>
            </div>
            <div className="boot-bar">
              <i style={{ width: `${count}%` }} />
            </div>
            <div className="boot-log">{line}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
