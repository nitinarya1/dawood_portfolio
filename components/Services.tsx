import { services } from "@/data/profile";
import { ServiceIcon } from "./icons";
import SectionHead from "./SectionHead";

const HEADS = [
  { c: "var(--gold)", ink: "#1b1206" },
  { c: "var(--green)", ink: "#ffffff" },
  { c: "var(--panel-2)", ink: "var(--ink)" },
];
const TILT = [-0.8, 0.6, -0.4, 0.8, -0.6, 0.5];

export default function Services() {
  return (
    <section className="section" id="after-hours">
      <div className="wrap">
        <SectionHead num="03" title="Mischief After Hours" kicker="Six side gigs, one variant" />
        <div className="grid-3">
          {services.map((s, i) => (
            <article
              key={s.key}
              className="panel panel-hover svc reveal"
              style={{
                ["--c" as string]: HEADS[i % 3].c,
                ["--c-ink" as string]: HEADS[i % 3].ink,
                transform: `rotate(${TILT[i % TILT.length]}deg)`,
                transitionDelay: `${(i % 3) * 70}ms`,
              }}
            >
              <div className="strip">
                <span className="svc-icon">
                  <ServiceIcon k={s.key} />
                </span>
                <h3 className="caps">{s.name}</h3>
              </div>
              <div className="svc-body">
                <p>{s.blurb}</p>
                <ul className="svc-list">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="chips">
                  {s.tools.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
