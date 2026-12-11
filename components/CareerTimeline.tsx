"use client";

import { useState } from "react";
import { career, type CareerEntry } from "@/data/profile";
import SectionHead from "./SectionHead";

const SHOW = 4;

function Job({ c, k, branch }: { c: CareerEntry; k: number; branch: number }) {
  const [more, setMore] = useState(false);
  const points = more ? c.points : c.points.slice(0, SHOW);

  return (
    <li className="job reveal">
      {c.current && <span className="burst comic now-sticker">Now!</span>}
      <article className="panel" style={{ transform: `rotate(${k % 2 ? 0.4 : -0.4}deg)` }}>
        <div className="strip">
          <div>
            <span className="job-branch">Branch {String(branch).padStart(2, "0")}</span>
            <h3 className="comic">{c.company}</h3>
            <p className="caps job-role">
              {c.role}
              {c.place ? <span className="faint"> · {c.place}</span> : null}
            </p>
          </div>
          <span className="caption">{c.period}</span>
        </div>
        <div className="job-body">
          <ul className="bullets">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="chips">
            <span className="chip">{c.tag}</span>
          </div>
          {c.points.length > SHOW && (
            <button className="btn btn-sm job-more" onClick={() => setMore((m) => !m)} aria-expanded={more}>
              {more ? "Show less ↑" : `${c.points.length - SHOW} more ↓`}
            </button>
          )}
        </div>
      </article>
    </li>
  );
}

export default function CareerTimeline() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead num="02" title="The Sacred Timeline" kicker="Every branch that led here" />
        <ol className="career">
          {career.map((c, k) => (
            <Job key={c.company} c={c} k={k} branch={career.length - k} />
          ))}
        </ol>
      </div>
    </section>
  );
}
