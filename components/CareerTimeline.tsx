"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { career } from "@/data/profile";
import { SectionHead } from "./Reveal";

export default function CareerTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section className="section" id="timeline">
      <div className="container">
        <SectionHead
          eyebrow="The prime timeline"
          title={
            <>
              Every branch that <em>led here</em>
            </>
          }
          sub="From insurance verification to leading onboarding at an InsurTech — each stop added a new skill to the variant."
        />

        <div className="tl" ref={ref}>
          <div className="tl-spine">
            <motion.div className="tl-spine-fill" style={{ scaleY }} />
          </div>

          {career.map((c, i) => {
            const left = i % 2 === 0;
            return (
              <div className="tl-item" key={c.company}>
                <motion.span
                  className={`tl-node${c.current ? " current" : ""}`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 14 }}
                />
                <motion.span
                  className="tl-date"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {c.period}
                </motion.span>
                <motion.article
                  className="card tl-card"
                  initial={{ opacity: 0, x: left ? -80 : 80, rotateY: left ? 12 : -12 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                  whileHover={{ y: -4 }}
                >
                  <div className="tl-top">
                    <span className="tl-branch">BRANCH {String(career.length - i).padStart(2, "0")}</span>
                    <span className="chip">{c.tag}</span>
                    {c.current && (
                      <span className="chip" style={{ borderColor: "var(--green)", color: "var(--green)" }}>
                        ● Live
                      </span>
                    )}
                  </div>
                  <h3>{c.company}</h3>
                  <div className="tl-role">
                    {c.role}
                    {c.place ? ` · ${c.place}` : ""}
                  </div>
                  <ul>
                    {c.points.map((p, k) => (
                      <motion.li
                        key={k}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + k * 0.06 }}
                      >
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
