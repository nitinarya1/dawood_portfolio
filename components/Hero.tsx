"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, variants, type VariantKey } from "@/data/profile";
import { useBooted } from "./BootLoader";
import Magnetic from "./Magnetic";
import TimeDial from "./TimeDial";

function useTyped(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let j = 0;
    let deleting = false;
    let id: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = words[i % words.length];
      j += deleting ? -1 : 1;
      setText(word.slice(0, j));
      let delay = deleting ? 40 : 85;
      if (!deleting && j === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && j === 0) {
        deleting = false;
        i++;
        delay = 300;
      }
      id = setTimeout(step, delay);
    };
    id = setTimeout(step, 600);
    return () => clearTimeout(id);
  }, [words]);
  return text;
}

function SplitLine({ text, outline, ready, delay }: { text: string; outline?: boolean; ready: boolean; delay: number }) {
  return (
    <span className={`line${outline ? " outline" : ""}`}>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="char"
          initial={{ y: "110%", rotate: 8 }}
          animate={ready ? { y: "0%", rotate: 0 } : undefined}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease: [0.2, 0.9, 0.2, 1] }}
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ready = useBooted();
  const [variant, setVariant] = useState<VariantKey>("operator");
  const typed = useTyped(profile.roles);
  const v = variants[variant];
  const accent = variant === "operator" ? "var(--green)" : "var(--amber)";

  return (
    <section className="hero" id="top" style={{ ["--accent" as string]: accent }}>
      <div className="container hero-grid">
        <div>
          <motion.div
            className="hero-meta"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6 }}
          >
            <span className="chip hero-status">
              <i /> Open to collaborations
            </span>
            <span className="chip">Timeline ref · {profile.timelineRef}</span>
            <span className="chip">{profile.location}</span>
          </motion.div>

          <h1 className="hero-name" aria-label={profile.name}>
            <SplitLine text={profile.firstName} ready={ready} delay={0.1} />
            <SplitLine text={profile.lastName} outline ready={ready} delay={0.35} />
          </h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ delay: 0.9 }}
          >
            <span>&gt; variant.role =</span>
            <span className="typed">{typed}</span>
            <span className="caret" />
          </motion.div>

          <motion.div
            id="variants"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.05, duration: 0.7 }}
          >
            <div className="variant-switch" role="tablist" aria-label="Choose a variant">
              {(Object.keys(variants) as VariantKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={variant === k}
                  className={variant === k ? "active" : ""}
                  onClick={() => setVariant(k)}
                >
                  {variant === k && (
                    <motion.span
                      layoutId="variant-pill"
                      className="pill"
                      style={{ background: k === "operator" ? "var(--green)" : "var(--amber)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <small>
                    {variants[k].code} · {variants[k].hours}
                  </small>
                  <strong>{variants[k].label}</strong>
                </button>
              ))}
            </div>

            <div className="variant-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={variant}
                  initial={{ opacity: 0, x: 30, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -30, filter: "blur(6px)" }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 style={{ color: accent }}>{v.title}</h3>
                  <p>{v.summary}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hero-ctas">
              <Magnetic>
                <a href="#timeline" className="btn btn-primary">
                  Explore the timelines →
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn btn-ghost">
                  Open a channel
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
          transition={{ duration: 1.4, ease: [0.2, 0.9, 0.2, 1], delay: 0.2 }}
        >
          <TimeDial
            range={variant === "operator" ? [9, 17] : [17, 24]}
            label={variant === "operator" ? "PRIME · 09–17" : "BRANCH · 17–24"}
          />
        </motion.div>
      </div>

      <div className="scroll-hint">
        SCROLL
        <span />
      </div>
    </section>
  );
}
