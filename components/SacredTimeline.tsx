"use client";

import { useState } from "react";
import { career, type CareerEntry } from "@/data/profile";
import SectionHead from "./SectionHead";

const SHOW = 3;

function NexusEvent({ c, n, side }: { c: CareerEntry; n: number; side: "l" | "r" }) {
  const [more, setMore] = useState(false);
  const points = more ? c.points : c.points.slice(0, SHOW);

  return (
    <li className={`nx nx-${side} reveal`} data-current={c.current ? "" : undefined}>
      <div className="nx-node" aria-hidden>
        <span className="crt">{c.year}</span>
      </div>
      <span className="nx-branch" aria-hidden />
      <article className="nx-card">
        <div className="nx-tab mono">
          Nexus event {String(n).padStart(2, "0")}
          {c.current && <b className="nx-now">Present</b>}
        </div>
        <div className="nx-body">
          <p className="nx-line">{c.nexus}</p>
          <h3 className="display nx-company">{c.company}</h3>
          <p className="nx-role">
            {c.role}
            {c.place ? <span> · {c.place}</span> : null}
          </p>
          <p className="mono nx-meta">
            <span>{c.period}</span>
            <span className="tag">{c.tag}</span>
          </p>
          <ul className="ticks">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {c.points.length > SHOW && (
            <button className="link-btn mono" onClick={() => setMore((m) => !m)} aria-expanded={more}>
              {more ? "Collapse record ↑" : `Read ${c.points.length - SHOW} more entries ↓`}
            </button>
          )}
        </div>
      </article>
    </li>
  );
}

export default function SacredTimeline() {
  return (
    <section className="section" id="timeline">
      <div className="wrap">
        <SectionHead
          file="File 02 · Sacred timeline"
          title="Every branch that led here"
          kicker={`${career.length} nexus events, read from the present back to the origin point.`}
        />

        <div className="st">
          <p className="st-cap st-top crt">
            <i aria-hidden /> You are here
          </p>
          <ol>
            {career.map((c, k) => (
              <NexusEvent key={c.company} c={c} n={career.length - k} side={k % 2 ? "r" : "l"} />
            ))}
          </ol>
          <p className="st-cap st-bottom crt">Origin point · {career[career.length - 1].year} · Bengaluru</p>
        </div>
      </div>
    </section>
  );
}
