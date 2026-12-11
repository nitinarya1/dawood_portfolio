"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import { fromHours, useIstTime } from "./useIstTime";

const X = (h: number) => 30 + (h / 24) * 940;
const MAIN_Y = 140;
const BRANCH_Y = 62;

type Slot = { from: number; to: number; line: "off" | "prime" | "between" | "branch"; text: string };

const SLOTS: Slot[] = [
  { from: 0, to: 7, line: "off", text: "Asleep. Even variants rest." },
  { from: 7, to: 9, line: "between", text: "Coffee, commute and a brave attempt at inbox zero." },
  { from: 9, to: 13, line: "prime", text: "Client kickoffs, onboarding plans and the team's priorities for the day." },
  { from: 13, to: 14, line: "prime", text: "Lunch, then whatever escalation arrived during lunch." },
  { from: 14, to: 17, line: "prime", text: "Policy ops, endorsements, insurer reconciliation and go-lives." },
  { from: 17, to: 18, line: "between", text: "The commute home. The branch is forming." },
  { from: 18, to: 21, line: "branch", text: "Cutting reels, grading photos and designing posts." },
  { from: 21, to: 24, line: "branch", text: "Event plans, content calendars and PR drafts." },
];

const LINE_NAME: Record<Slot["line"], string> = {
  off: "No active timeline",
  prime: "Prime timeline · The Operator",
  between: "Between timelines",
  branch: "Branch timeline · The Creator",
};

const slotAt = (h: number) => SLOTS.find((s) => h >= s.from && h < s.to) ?? SLOTS[0];

export default function DayMonitor() {
  const now = useIstTime();
  const [scrub, setScrub] = useState<number | null>(null);
  const nowH = now ? now.getHours() + now.getMinutes() / 60 : 11;
  const h = scrub ?? nowH;
  const slot = slotAt(h);
  const onBranch = h >= 18;
  const markerY = onBranch ? BRANCH_Y : MAIN_Y;

  return (
    <section className="section" id="day">
      <div className="wrap">
        <SectionHead
          file="File 01 · Temporal monitor"
          title="One variant, two timelines"
          kicker="A weekday in Bengaluru. Drag across it to see which timeline is active."
        />

        <div className="monitor reveal">
          <div className="monitor-bezel">
            <div className="monitor-screen crt-screen">
              <div className="monitor-top crt">
                <span>{fromHours(h)} IST</span>
                <span className={`line-${slot.line}`}>{LINE_NAME[slot.line]}</span>
              </div>

              <svg viewBox="0 0 1000 200" className="monitor-svg" aria-hidden>
                {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((t) => (
                  <g key={t}>
                    <line x1={X(t)} x2={X(t)} y1="18" y2="178" className="grid" />
                    <text x={X(t)} y="196" className={`tick ${t % 6 ? "odd" : ""}`}>
                      {String(t).padStart(2, "0")}
                    </text>
                  </g>
                ))}
                <path d={`M${X(0)} ${MAIN_Y} H${X(7)}`} className="strand off" />
                <path d={`M${X(7)} ${MAIN_Y} H${X(9)}`} className="strand dim" />
                <path d={`M${X(17)} ${MAIN_Y} H${X(24)}`} className="strand dim" />
                <path d={`M${X(9)} ${MAIN_Y} H${X(17)}`} className="strand prime" />
                <path
                  d={`M${X(17.2)} ${MAIN_Y} C ${X(18.2)} ${MAIN_Y}, ${X(17.6)} ${BRANCH_Y}, ${X(18.8)} ${BRANCH_Y} H${X(24)}`}
                  className="strand branch"
                />
                <circle cx={X(17.2)} cy={MAIN_Y} r="6" className="nexus" />
                <text x={X(9.3)} y={MAIN_Y - 14} className="lbl prime-lbl">
                  PRIME · PAZCARE
                </text>
                <text x={X(19.1)} y={BRANCH_Y - 14} className="lbl branch-lbl">
                  BRANCH · CREATIVE
                </text>
                <text x={X(17.2)} y={MAIN_Y + 26} className="lbl nexus-lbl" textAnchor="middle">
                  NEXUS 17:00
                </text>
                <line x1={X(h)} x2={X(h)} y1="18" y2="178" className="marker" />
                <circle cx={X(h)} cy={h < 7 ? MAIN_Y : markerY} r="7" className="marker-dot" />
              </svg>

              <input
                type="range"
                min={0}
                max={23.75}
                step={0.25}
                value={h}
                onChange={(e) => setScrub(Number(e.target.value))}
                className="scrubber"
                aria-label="Scrub through the day"
                aria-valuetext={`${fromHours(h)}, ${LINE_NAME[slot.line]}`}
              />

              <div className="monitor-read crt">
                <span>&gt; {slot.text}</span>
                <button className="now-btn mono" onClick={() => setScrub(null)} disabled={scrub === null}>
                  {scrub === null ? "Live" : "Back to now"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="day-cols">
          <article className="panel day-col reveal" data-line="prime">
            <span className="mono day-hours">09:00 – 17:00 · Prime</span>
            <h3 className="display">The Operator</h3>
            <ul className="ticks">
              <li>Leading a 5-member onboarding team at Pazcare</li>
              <li>Client kickoffs, onboarding plans and go-lives</li>
              <li>Policy ops, endorsements and insurer reconciliation</li>
              <li>Closing escalations and automating workflows with Engineering</li>
            </ul>
          </article>
          <article className="panel day-col reveal" data-line="branch" style={{ transitionDelay: "100ms" }}>
            <span className="mono day-hours">18:00 onwards · Branch</span>
            <h3 className="display">The Creator</h3>
            <ul className="ticks">
              <li>Planning and running events end to end</li>
              <li>Video edits, reels and after-movies</li>
              <li>Graphic design and photo editing</li>
              <li>Social media, marketing and PR</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
