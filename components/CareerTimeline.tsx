"use client";

import { useState } from "react";
import { career, type CareerEntry } from "@/data/profile";
import SectionHead from "./SectionHead";

const SHOW = 4;

function Entry({ c, branch }: { c: CareerEntry; branch: number }) {
  const [more, setMore] = useState(false);
  const points = more ? c.points : c.points.slice(0, SHOW);

  return (
    <li className="tl-item reveal">
      <span className={`tl-node${c.current ? " current" : ""}`} aria-hidden />
      <article className="panel panel-hover tl-card">
        <div className="tl-head">
          <div>
            <h3>{c.company}</h3>
            <div className="tl-role">
              {c.role}
              {c.place ? ` · ${c.place}` : ""}
            </div>
          </div>
          <div className="tl-chips">
            <span className="chip">Branch {String(branch).padStart(2, "0")}</span>
            <span className="chip">{c.tag}</span>
            <span className={`chip${c.current ? " green" : ""}`}>{c.period}</span>
          </div>
        </div>
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {c.points.length > SHOW && (
          <button className="tl-more" onClick={() => setMore((m) => !m)} aria-expanded={more}>
            {more ? "Show less ↑" : `Show ${c.points.length - SHOW} more ↓`}
          </button>
        )}
      </article>
    </li>
  );
}

export default function CareerTimeline() {
  return (
    <section className="section" id="timeline">
      <div className="container">
        <SectionHead
          tag="The prime timeline"
          title={
            <>
              Every branch that <em>led here</em>
            </>
          }
          sub="From insurance verification to leading onboarding at an InsurTech. Each stop added something new."
        />
        <ol className="tl" style={{ listStyle: "none", margin: 0 }}>
          {career.map((c, i) => (
            <Entry key={c.company} c={c} branch={career.length - i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
