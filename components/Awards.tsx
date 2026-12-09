"use client";

import { motion } from "framer-motion";
import { awards, education } from "@/data/profile";
import { MedalIcon } from "./icons";
import Reveal, { SectionHead } from "./Reveal";

export default function Awards() {
  return (
    <section className="section" id="awards">
      <div className="container">
        <SectionHead
          eyebrow="Commendations"
          title={
            <>
              Recognised <span className="amber">across timelines</span>
            </>
          }
        />
        <div className="awards-grid">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              className="card award"
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ scale: 1.03 }}
            >
              <MedalIcon />
              <h3>{a.title}</h3>
              <span className="mono">
                {a.org} · {a.date}
              </span>
            </motion.div>
          ))}
        </div>
        <Reveal className="card edu-card" delay={0.1}>
          <div>
            <span className="eyebrow">Education</span>
            <h3 style={{ marginTop: 10 }}>{education.degree}</h3>
            <p style={{ color: "var(--muted)", marginTop: 6 }}>{education.school}</p>
          </div>
          <span className="chip">{education.period}</span>
        </Reveal>
      </div>
    </section>
  );
}
