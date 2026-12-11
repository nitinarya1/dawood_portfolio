"use client";

import { useEffect, useState } from "react";
import { profile, stats, variants, type VariantKey } from "@/data/profile";
import CountUp from "./CountUp";
import { Barcode, Multiverse } from "./art";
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

/** What this variant is probably doing right now in Bengaluru. */
function doingNow(hour: number) {
  if (hour >= 9 && hour < 17) return "on the prime timeline, onboarding a client";
  if (hour >= 17 && hour < 18) return "between timelines, on the commute";
  if (hour >= 18) return "on the branch, probably editing a reel";
  return "off every timeline, asleep";
}

const CHARGES = [
  "Running two timelines at once, 09:00–17:00 and 18:00–late.",
  "Cutting onboarding time from 2 days to 1 without permission from the clock.",
  "Closing 100% of escalations. The Archive finds this suspicious.",
];

const HEIGHTS = [190, 180, 170, 160, 150];

export default function Hero() {
  const [variant, setVariant] = useState<VariantKey>("operator");
  const role = useRotatingRole(profile.roles);
  const now = useIstTime();
  const v = variants[variant];

  return (
    <section className="hero" id="top" data-variant={variant}>
      <Multiverse className="hero-bg" />
      <div className="hero-vignette" aria-hidden />

      <div className="wrap">
        <div className="hero-grid">
          <div className="reveal">
            <p className="file-line mono">
              <span>Case no. {profile.timelineRef}</span>
              <span>Class: Variant</span>
              <span className="live">
                <i aria-hidden /> Status: Active
              </span>
            </p>

            <h1 className="hero-name display">
              <small>Shaik</small>
              <span>{profile.firstName}</span>
              <span className="outline">{profile.lastName}</span>
            </h1>

            <p className="hero-role">
              Ops lead on the Sacred Timeline. Creator on a branch.
              <br />
              <span className="crt typed">
                &gt; {role}
                <span className="caret" />
              </span>
            </p>

            <div className="charges">
              <span className="charges-title mono">Recorded deviations</span>
              <ol>
                {CHARGES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </div>

            <div className="btn-row">
              <a href="#timeline" className="btn btn-primary">
                Follow the timeline ↓
              </a>
              <a href="#contact" className="btn">
                Open a time door
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <figure className="mugshot">
              <div className="mug-head mono">
                <span>Variant processing</span>
                <span>Frame 01/01</span>
              </div>
              <div className="mug-frame">
                <div className="mug-chart" aria-hidden>
                  {HEIGHTS.map((h, k) => (
                    <span key={h} style={{ top: `${6 + k * 21}%` }}>
                      {h}
                    </span>
                  ))}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
                <div className="mug-plate mono" aria-hidden>
                  <b>{profile.name.toUpperCase()}</b>
                  <span>
                    {profile.timelineRef} · {variant === "operator" ? "PRIME" : "BRANCH"}
                  </span>
                </div>
                <span className="stamp" aria-hidden>
                  Not
                  <br />
                  pruned
                </span>
              </div>
              <figcaption className="mug-foot mono">
                <Barcode value={profile.timelineRef + profile.name} className="barcode" />
                <span>
                  {now ? (
                    <>
                      BLR {hhmm(now)} IST · {doingNow(now.getHours())}
                    </>
                  ) : (
                    <>{profile.location} · IST</>
                  )}
                </span>
              </figcaption>
            </figure>

            <div className="variant-switch" role="tablist" aria-label="Which timeline to view">
              {(Object.keys(variants) as VariantKey[]).map((k) => (
                <button key={k} role="tab" aria-selected={variant === k} onClick={() => setVariant(k)}>
                  <span className="mono">
                    {variants[k].code} · {variants[k].hours}
                  </span>
                  <b>{variants[k].label}</b>
                </button>
              ))}
            </div>
            <div className="variant-brief" key={variant}>
              <p className="mono variant-title">{v.title}</p>
              <p>{v.summary}</p>
            </div>
          </div>
        </div>

        <div className="readings reveal">
          <div className="readings-head mono">
            <span>Temporal readings</span>
            <span>Source: service record, {profile.location}</span>
          </div>
          <ul>
            {stats.map((s) => (
              <li key={s.label}>
                <span className="crt reading-num">
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
                <span className="reading-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
