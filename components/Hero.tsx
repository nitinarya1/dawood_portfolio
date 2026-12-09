"use client";

import { useEffect, useState } from "react";
import { profile, stats, variants, type VariantKey } from "@/data/profile";
import BranchArt from "./BranchArt";
import CountUp from "./CountUp";
import { hhmm, useIstTime } from "./useIstTime";

function useRotatingRole(roles: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 35);
    else if (deleting && text.length === 0)
      t = setTimeout(() => {
        setDeleting(false);
        setI((i + 1) % roles.length);
      }, 250);
    else t = setTimeout(() => setText(full.slice(0, text.length + 1)), 70);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  return text;
}

export default function Hero() {
  const [variant, setVariant] = useState<VariantKey>("operator");
  const role = useRotatingRole(profile.roles);
  const now = useIstTime();
  const v = variants[variant];
  const accent = variant === "operator" ? "var(--green)" : "var(--amber)";

  return (
    <section className="hero" id="top" style={{ ["--accent" as string]: accent }}>
      <BranchArt size={300} className="hero-deco" style={{ top: -10, left: -20 }} />
      <BranchArt size={240} className="hero-deco" style={{ top: 10, right: -30, transform: "scaleX(-1)" }} />

      <div className="container">
        <div className="hero-grid">
          <div className="reveal">
            <div className="hero-meta">
              <span className="chip green">
                <i className="status-dot" />
                Open to collaborations
              </span>
              <span className="chip">{profile.location}</span>
            </div>

            <h1 className="hero-name">
              {profile.firstName}
              <span className="outline">{profile.lastName}</span>
            </h1>

            <p className="hero-role">
              &gt; variant.role = <span className="typed">{role}</span>
              <span className="caret" />
            </p>

            <div className="variant-switch" role="tablist" aria-label="Choose a variant">
              {(Object.keys(variants) as VariantKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={variant === k}
                  onClick={() => setVariant(k)}
                  style={variant === k ? { ["--accent" as string]: k === "operator" ? "var(--green)" : "var(--amber)" } : undefined}
                >
                  <small>
                    {variants[k].code} · {variants[k].hours}
                  </small>
                  <strong>{variants[k].label}</strong>
                </button>
              ))}
            </div>

            <div className="variant-panel">
              <div key={variant}>
                <h3>{v.title}</h3>
                <p>{v.summary}</p>
              </div>
            </div>

            <div className="hero-ctas">
              <a href="#timeline" className="btn btn-primary">
                Explore the timeline ↓
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <figure className="panel photo-card" style={{ margin: 0 }}>
              <div className="photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
              </div>
              <div className="photo-badge">
                <strong>{now ? hhmm(now) : "--:--"}</strong>
                <span>BLR · IST · {variant === "operator" ? "Prime 09–17" : "Branch 17–∞"}</span>
              </div>
            </figure>
            <p className="photo-caption">Variant SDA · {profile.timelineRef}</p>
          </div>
        </div>

        <ul className="stats-grid">
          {stats.map((s, k) => (
            <li key={s.label} className="panel stat reveal" style={{ transitionDelay: `${k * 60}ms` }}>
              <div className="stat-value">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
