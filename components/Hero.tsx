"use client";

import { useEffect, useState } from "react";
import { profile, stats, variants, type VariantKey } from "@/data/profile";
import CountUp from "./CountUp";
import { TimelineArt } from "./LokiArt";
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

/** What Dawood is probably doing right now in Bengaluru. */
function doingNow(hour: number) {
  if (hour >= 9 && hour < 17) return "probably onboarding a client";
  if (hour >= 17 && hour < 18) return "probably on the commute home";
  if (hour >= 18) return "probably editing a reel";
  return "probably asleep";
}

const BURSTS = [
  { bg: "var(--gold)", fg: "#1b1206" },
  { bg: "var(--green)", fg: "#ffffff" },
  { bg: "var(--panel-2)", fg: "var(--ink)" },
  { bg: "var(--gold)", fg: "#1b1206" },
  { bg: "var(--green)", fg: "#ffffff" },
  { bg: "var(--panel-2)", fg: "var(--ink)" },
];

export default function Hero() {
  const [variant, setVariant] = useState<VariantKey>("operator");
  const role = useRotatingRole(profile.roles);
  const now = useIstTime();
  const v = variants[variant];

  return (
    <section className="hero" id="top" data-variant={variant}>
      <div className="wrap">
        <div className="hero-grid">
          <div className="reveal">
            <span className="caption">Meanwhile, on the sacred timeline…</span>
            <h1 className="title-pop hero-name">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
            <p className="caps hero-role">
              <span className="accent">Ops lead by day, creator by night ·</span>{" "}
              <span className="typed">
                {role}
                <span className="caret" />
              </span>
            </p>

            <div className="tabs" role="tablist" aria-label="Day job or after hours">
              {(Object.keys(variants) as VariantKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  className="tab"
                  aria-selected={variant === k}
                  onClick={() => setVariant(k)}
                  style={{
                    ["--tab-on" as string]: k === "operator" ? "var(--green)" : "var(--gold)",
                    ["--tab-ink" as string]: k === "operator" ? "#ffffff" : "#1b1206",
                  }}
                >
                  {variants[k].label}
                  <small>
                    {variants[k].code} · {variants[k].hours}
                  </small>
                </button>
              ))}
            </div>

            <div className="bubble hero-bubble pop" key={variant}>
              <p className="caps bubble-title">{v.title}</p>
              <p>{v.summary}</p>
            </div>

            <div className="btn-row">
              <a href="#work" className="btn btn-primary">
                See the work ↓
              </a>
              <a href="#contact" className="btn btn-yellow">
                Get in touch
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <figure className="panel photo-panel">
              <div className="strip">
                <span className="caps">{variant === "operator" ? "Variant SDA · prime timeline" : "Variant SDA · branched"}</span>
                <span aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
              <span className="stamp" aria-hidden>
                Variant
                <br />
                Approved
              </span>
            </figure>
            <p className="caption clock-note">
              {now ? (
                <>
                  It&apos;s <b>{hhmm(now)}</b> in Bengaluru, so this variant is {doingNow(now.getHours())}.
                </>
              ) : (
                <>Bengaluru, India · IST</>
              )}
            </p>
          </div>
        </div>

        <TimelineArt className="timeline-art" />

        <ul className="bursts">
          {stats.map((s, k) => (
            <li key={s.label} className="reveal" style={{ transitionDelay: `${k * 70}ms` }}>
              <div className="burst-wrap">
                <div className="burst" />
                <div className="burst" style={{ background: BURSTS[k % BURSTS.length].bg }}>
                  <span className="comic burst-num" style={{ color: BURSTS[k % BURSTS.length].fg }}>
                    <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </span>
                </div>
              </div>
              <span className="caps burst-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
