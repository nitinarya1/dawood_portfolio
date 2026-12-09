import { awards, education } from "@/data/profile";
import { MedalIcon } from "./icons";
import SectionHead from "./SectionHead";

export default function Awards() {
  return (
    <section className="section" id="awards">
      <div className="container">
        <SectionHead
          amber
          tag="Recognition"
          title={
            <>
              Awards & <span className="amber">education</span>
            </>
          }
        />
        <div className="awards-grid">
          {awards.map((a, i) => (
            <div key={a.title} className="panel panel-hover award reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <MedalIcon />
              <h3>{a.title}</h3>
              <span className="mono">
                {a.org} · {a.date}
              </span>
            </div>
          ))}
        </div>
        <div className="panel edu-card reveal">
          <div>
            <span className="tag">Education</span>
            <h3>{education.degree}</h3>
            <p className="muted" style={{ marginTop: 4 }}>
              {education.school}
            </p>
          </div>
          <span className="chip">{education.period}</span>
        </div>
      </div>
    </section>
  );
}
