import { skills } from "@/data/profile";
import SectionHead from "./SectionHead";

const GROUPS = [
  { title: "Prime timeline · operations", items: skills.operations, color: "var(--green)", ink: "#ffffff", tilt: -0.6 },
  { title: "Branched timeline · creative", items: skills.creative, color: "var(--gold)", ink: "#1b1206", tilt: 0.6 },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead num="04" title="Powers" kicker="Tricks from both timelines" />
        <div className="skills-grid">
          {GROUPS.map((g, k) => (
            <div
              key={g.title}
              className="panel skill-box reveal"
              style={{ ["--c" as string]: g.color, ["--c-ink" as string]: g.ink, transform: `rotate(${g.tilt}deg)`, transitionDelay: `${k * 80}ms` }}
            >
              <h3 className="caps strip">{g.title}</h3>
              <ul className="halftone">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
