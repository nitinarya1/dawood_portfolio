"use client";

import SectionHead from "./SectionHead";
import { hhmm, useIstTime } from "./useIstTime";

export default function DayTimelines() {
  const now = useIstTime();
  const hour = now ? now.getHours() + now.getMinutes() / 60 : null;
  const status =
    hour === null ? "" : hour >= 9 && hour < 17 ? "day job" : hour >= 18 ? "creative shift" : hour >= 17 ? "commute" : "sleeping";

  return (
    <section className="section" id="day">
      <div className="wrap">
        <SectionHead num="01" title="Two Timelines" kicker="One variant, two shifts" />

        <div className="panel day-panel reveal">
          <div className="strip">
            <span className="caps">A typical weekday on the timeline, IST</span>
            <span className="caption">9 to 5, then 6 to late</span>
          </div>

          <div className="day-body">
            <div className="day-bar caps">
              <div className="sleep">Sleep & coffee</div>
              <div className="ops">Pazcare</div>
              <div className="gap" aria-hidden />
              <div className="creative">Side gigs</div>
              {hour !== null && now && (
                <div className="day-now" style={{ left: `${(hour / 24) * 100}%` }}>
                  <span className={`caption ${hour > 15 ? "to-left" : hour < 9 ? "to-right" : ""}`}>
                    Now {hhmm(now)} · {status}
                  </span>
                </div>
              )}
            </div>
            <div className="day-hours mono faint">
              {["00", "03", "06", "09", "12", "15", "18", "21", "24"].map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>

            <div className="day-cols">
              <div className="panel day-col" style={{ ["--c" as string]: "var(--green)" }}>
                <div className="strip">
                  <span className="caps">09:00 – 17:00</span>
                  <h3 className="comic">The Operator</h3>
                </div>
                <ul className="bullets">
                  <li>Leading a 5-member onboarding team at Pazcare</li>
                  <li>Client kickoffs, onboarding plans and go-lives</li>
                  <li>Policy ops, endorsements and insurer reconciliation</li>
                  <li>Closing escalations and automating workflows with Engineering</li>
                </ul>
              </div>
              <div className="panel day-col" style={{ ["--c" as string]: "var(--gold)", ["--c-ink" as string]: "#1b1206", ["--bullet" as string]: "var(--gold)" }}>
                <div className="strip">
                  <span className="caps">18:00 onwards</span>
                  <h3 className="comic">The Creator</h3>
                </div>
                <ul className="bullets">
                  <li>Planning and running events end to end</li>
                  <li>Video edits, reels and after-movies</li>
                  <li>Graphic design and photo editing</li>
                  <li>Social media, marketing and PR</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
