"use client";

import { useState } from "react";
import { services, stones, type ServiceKey } from "@/data/profile";
import { Gem } from "./art";
import SectionHead from "./SectionHead";

export const FILTER_EVENT = "sda:filter-cases";

export default function InfinityStones() {
  const [active, setActive] = useState<ServiceKey>(services[0].key);
  const [seen, setSeen] = useState<Set<ServiceKey>>(() => new Set([services[0].key]));
  const s = services.find((x) => x.key === active)!;
  const st = stones[active];
  const all = seen.size === services.length;

  const pick = (k: ServiceKey) => {
    setActive(k);
    setSeen((prev) => new Set(prev).add(k));
  };

  const showCases = () => {
    window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: active }));
    document.getElementById("cases")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section stones-section" id="stones">
      <div className="wrap">
        <SectionHead
          file="File 03 · Evidence locker"
          title="The Infinity Stones"
          kicker="Six creative powers, recovered from the branch timeline. In this office they are used as paperweights."
        />

        <div className="stones reveal" style={{ ["--stone" as string]: st.color, ["--stone-glow" as string]: st.glow }}>
          <div className="tray">
            <div className="tray-head mono">
              <span>Drawer 6 · Confiscated items</span>
              <span>
                Inspected {seen.size}/{services.length}
              </span>
            </div>
            <div className="tray-grid" role="tablist" aria-label="Infinity Stones">
              {services.map((x) => {
                const g = stones[x.key];
                return (
                  <button
                    key={x.key}
                    role="tab"
                    aria-selected={active === x.key}
                    aria-controls="stone-panel"
                    className="slot"
                    onClick={() => pick(x.key)}
                    style={{ ["--c" as string]: g.color, ["--g" as string]: g.glow }}
                  >
                    <Gem id={`gem-${g.key}`} color={g.color} glow={g.glow} sides={g.sides} stretch={g.stretch} size={84} className="gem" />
                    <span className="slot-name mono">{g.name}</span>
                    <span className="slot-sub">{x.name}</span>
                    {seen.has(x.key) && <span className="slot-seen" aria-label="inspected" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="stone-panel" id="stone-panel" role="tabpanel" aria-live="polite" key={active}>
            <div className="stone-hero">
              <Gem id={`gem-big-${st.key}`} color={st.color} glow={st.glow} sides={st.sides} stretch={st.stretch} size={150} className="gem gem-big" />
              <div>
                <span className="mono stone-code">
                  {st.name} · Universe {s.universe}
                </span>
                <h3 className="display stone-title">{s.name}</h3>
              </div>
            </div>
            <p className="stone-power">{st.power}</p>
            <p className="muted">{s.blurb}</p>

            <div className="stone-cols">
              <div>
                <span className="mono label">Abilities</span>
                <ul className="ticks">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="mono label">Instruments</span>
                <div className="chips">
                  {s.tools.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="btn-row">
              <button className="btn btn-stone" onClick={showCases}>
                See {s.name.toLowerCase()} case files →
              </button>
            </div>

            <p className={`stone-note mono ${all ? "done" : ""}`}>
              {all
                ? "All six stones inspected. Most variants don't get this far. The time door is at the bottom of the page."
                : `${services.length - seen.size} stone${services.length - seen.size === 1 ? "" : "s"} left to inspect.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
