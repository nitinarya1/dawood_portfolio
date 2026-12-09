import { services } from "@/data/profile";
import { ServiceIcon } from "./icons";
import SectionHead from "./SectionHead";

export default function Services() {
  return (
    <section className="section" id="universes">
      <div className="container">
        <SectionHead
          amber
          tag="The creative side"
          title={
            <>
              Six universes. <span className="amber">One variant.</span>
            </>
          }
          sub="The side hustle runs with the same mindset as the day job: clear scope, clean hand-offs, on-time delivery."
        />
        <div className="services-grid">
          {services.map((s, i) => (
            <article key={s.key} className="panel panel-hover svc reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <div className="svc-head">
                <div className="svc-icon">
                  <ServiceIcon k={s.key} />
                </div>
                <span className="svc-uni">UNIVERSE {s.universe}</span>
              </div>
              <h3>{s.name}</h3>
              <p>{s.blurb}</p>
              <ul className="svc-list">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="svc-tools">
                {s.tools.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
