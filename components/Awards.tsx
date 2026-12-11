import { awards, education } from "@/data/profile";
import SectionHead from "./SectionHead";

export default function Awards() {
  return (
    <section className="section" id="awards">
      <div className="wrap">
        <SectionHead num="06" title="Medals & Origin" kicker="Recognition and education" />
        <div className="origin-grid">
          <div className="panel edu reveal">
            <span className="caption">{education.period}</span>
            <p className="comic">{education.school}</p>
            <p className="muted">{education.degree}</p>
          </div>

          <div className="panel medals reveal" style={{ transitionDelay: "100ms" }}>
            <h3 className="caps">Awards</h3>
            <ul>
              {awards.map((a, k) => (
                <li key={a.title}>
                  <span className="burst comic medal-num" aria-hidden>
                    {k + 1}
                  </span>
                  <div>
                    <strong>{a.title}</strong>
                    <span className="muted">
                      {a.org} · {a.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
