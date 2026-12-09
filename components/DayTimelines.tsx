"use client";

import SectionHead from "./SectionHead";
import { hhmm, useIstTime } from "./useIstTime";

export default function DayTimelines() {
  const now = useIstTime();
  const hour = now ? now.getHours() + now.getMinutes() / 60 : null;
  const status =
    hour === null ? "" : hour >= 9 && hour < 17 ? "Operator on duty" : hour >= 17 ? "Creator on duty" : "Recharging";

  return (
    <section className="section" id="day">
      <div className="container">
        <SectionHead
          tag="One day · two timelines"
          title={
            <>
              9 to 5 on the <em>prime</em>. After 5 on the <span className="amber">branch</span>.
            </>
          }
          sub="Same person, same discipline, two very different outputs. Here is how a day splits."
        />

        <div className="panel day-card reveal">
          <div className="day-bar">
            <div className="day-seg ops">09–17 · Pazcare</div>
            <div className="day-seg creative">18–24 · Side hustle</div>
            {hour !== null && now && (
              <div className="day-now" style={{ left: `${(hour / 24) * 100}%` }}>
                <span>
                  NOW {hhmm(now)} · {status}
                </span>
              </div>
            )}
          </div>
          <div className="day-hours">
            {["00", "03", "06", "09", "12", "15", "18", "21", "24"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          <div className="day-columns">
            <div className="day-col" style={{ ["--c" as string]: "var(--green)" }}>
              <span className="tag">Prime timeline · 09:00–17:00</span>
              <h3>Team Lead, Onboarding & Ops</h3>
              <ul>
                <li>Leading a 5-member onboarding team at Pazcare</li>
                <li>Client kickoffs, onboarding plans and Go-Lives</li>
                <li>Policy ops, endorsements and insurer reconciliation</li>
                <li>Escalations closed, workflows automated with Engineering</li>
              </ul>
            </div>
            <div className="day-col" style={{ ["--c" as string]: "var(--amber)" }}>
              <span className="tag amber">Branch timeline · after hours</span>
              <h3>Creator & Side Hustle</h3>
              <ul>
                <li>Planning and running events end-to-end</li>
                <li>Video edits, reels and after-movies</li>
                <li>Graphic design and photo editing</li>
                <li>Social media management, marketing and PR</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
