"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionHead } from "./Reveal";
import Reveal from "./Reveal";

function istHour() {
  const d = new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  return ist.getHours() + ist.getMinutes() / 60;
}

export default function DayTimelines() {
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => {
    setHour(istHour());
    const id = setInterval(() => setHour(istHour()), 60000);
    return () => clearInterval(id);
  }, []);

  const active = hour === null ? "" : hour >= 9 && hour < 17 ? "Operator on duty" : hour >= 17 ? "Creator on duty" : "Recharging";

  return (
    <section className="section" id="day">
      <div className="container">
        <SectionHead
          eyebrow="One day · two timelines"
          title={
            <>
              9 to 5 on the <em>prime</em>. After 5 on the <span className="amber">branch</span>.
            </>
          }
          sub="Same person, same discipline — two very different outputs. Here is how a day splits across the multiverse."
        />

        <Reveal className="card day-clock">
          <div className="day-bar">
            <motion.div
              className="day-seg ops"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}
            >
              09–17 · Pazcare
            </motion.div>
            <motion.div
              className="day-seg creative"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.7, 0, 0.2, 1] }}
            >
              18–24 · Side hustle
            </motion.div>
            {hour !== null && (
              <motion.div
                className="day-now"
                data-label={`NOW · ${active}`}
                initial={{ left: "0%" }}
                whileInView={{ left: `${(hour / 24) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: [0.2, 0.8, 0.2, 1] }}
              />
            )}
          </div>
          <div className="day-hours mono">
            {["00", "03", "06", "09", "12", "15", "18", "21", "24"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          <div className="day-columns">
            <motion.div
              className="day-col"
              style={{ ["--c" as string]: "var(--green)" }}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">Prime timeline · 09:00–17:00</span>
              <h3>Team Lead, Onboarding & Ops</h3>
              <ul>
                <li>Leading a 5-member onboarding team at Pazcare</li>
                <li>Client kickoffs, onboarding plans and Go-Lives</li>
                <li>Policy ops, endorsements and insurer reconciliation</li>
                <li>Escalations closed, workflows automated with Engineering</li>
              </ul>
            </motion.div>
            <motion.div
              className="day-col"
              style={{ ["--c" as string]: "var(--amber)" }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="eyebrow" style={{ color: "var(--amber)" }}>
                Branch timeline · after hours
              </span>
              <h3>Creator & Side Hustle</h3>
              <ul>
                <li>Planning and running events end-to-end</li>
                <li>Video edits, reels and after-movies</li>
                <li>Graphic design and photo editing</li>
                <li>Social media management, marketing and PR</li>
              </ul>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
