import { awards, education } from "@/data/profile";
import SectionHead from "./SectionHead";

export default function Commendations() {
  return (
    <section className="section" id="awards">
      <div className="wrap">
        <SectionHead file="File 06 · Commendations" title="Noted in the record" />
        <div className="awards">
          {awards.map((a, i) => (
            <article key={a.title} className="award reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <svg viewBox="0 0 48 48" className="award-seal" aria-hidden>
                <circle cx="24" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="24" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
                <path d="M16 31 l-4 14 l8 -4 l4 6 l2 -14 M32 31 l4 14 l-8 -4 l-4 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
              <span className="mono award-date">{a.date}</span>
              <h3 className="award-title">{a.title}</h3>
              <span className="award-org">{a.org}</span>
            </article>
          ))}
          <article className="award award-edu reveal" style={{ transitionDelay: `${awards.length * 80}ms` }}>
            <svg viewBox="0 0 48 48" className="award-seal" aria-hidden>
              <path d="M4 18 L24 9 L44 18 L24 27 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M12 22 V32 C 18 38, 30 38, 36 32 V22 M44 18 V30" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
            <span className="mono award-date">{education.period}</span>
            <h3 className="award-title">{education.degree}</h3>
            <span className="award-org">{education.school}</span>
          </article>
        </div>
      </div>
    </section>
  );
}
