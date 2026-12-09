import { skills } from "@/data/profile";
import SectionHead from "./SectionHead";

const GROUPS = [
  { title: "Operations · 09–17", items: skills.operations, color: "var(--green)", chip: "green" },
  { title: "Creative · after hours", items: skills.creative, color: "var(--amber)", chip: "amber" },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead
          tag="Toolkit"
          title={
            <>
              Skills from <em>both</em> timelines
            </>
          }
        />
        <div className="skills-grid">
          {GROUPS.map((g, k) => (
            <div
              key={g.title}
              className="panel skill-group reveal"
              style={{ ["--c" as string]: g.color, transitionDelay: `${k * 80}ms` }}
            >
              <h3>{g.title}</h3>
              <div>
                {g.items.map((s) => (
                  <span key={s} className={`chip ${g.chip}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
