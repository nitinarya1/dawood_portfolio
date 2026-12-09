"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { SectionHead } from "./Reveal";

function Ring({
  items,
  className,
  duration,
  reverse,
}: {
  items: string[];
  className: string;
  duration: number;
  reverse?: boolean;
}) {
  const dir = reverse ? -360 : 360;
  return (
    <div className={`orbit ${className}`}>
      <motion.div
        className="orbit-spin"
        animate={{ rotate: dir }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {items.map((s, i) => {
          const a = (i / items.length) * 360;
          return (
            <div
              key={s}
              className="orbit-item"
              style={{ transform: `rotate(${a}deg) translateY(-50cqw) rotate(${-a}deg)` }}
            >
              {/* counter-rotate so labels stay upright while the ring spins */}
              <motion.div
                animate={{ rotate: -dir }}
                transition={{ duration, ease: "linear", repeat: Infinity }}
              >
                <span className="chip" data-cursor>
                  {s}
                </span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function SkillsOrbit() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead
          eyebrow="Skill orbit"
          title={
            <>
              Everything <em>in orbit</em>
            </>
          }
          sub="Operations skills on the outer ring, creative skills on the inner ring — both pulled by the same core."
        />
        <motion.div
          className="orbit-wrap"
          initial={{ opacity: 0, scale: 0.7, rotate: -30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Ring items={skills.operations} className="orbit-2" duration={90} />
          <Ring items={skills.creative} className="orbit-1" duration={60} reverse />
          <div className="orbit-core">
            <span>
              SDA
              <br />
              <small className="mono" style={{ fontSize: 10, letterSpacing: "0.2em", color: "var(--muted)" }}>
                CORE
              </small>
            </span>
          </div>
        </motion.div>

        <div className="skills-fallback">
          <div>
            {skills.operations.map((s) => (
              <span className="chip" key={s} style={{ borderColor: "var(--green)", color: "var(--green)" }}>
                {s}
              </span>
            ))}
          </div>
          <div>
            {skills.creative.map((s) => (
              <span className="chip" key={s} style={{ borderColor: "var(--amber)", color: "var(--amber)" }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
