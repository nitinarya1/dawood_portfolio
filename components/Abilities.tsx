import { skills } from "@/data/profile";
import SectionHead from "./SectionHead";

export default function Abilities() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead file="File 04 · Variant abilities" title="Powers on record" kicker="Logged on each timeline separately." />
        <div className="abilities">
          <div className="panel ability reveal" data-line="prime">
            <div className="ability-head mono">
              <span>Prime timeline</span>
              <span>{skills.operations.length} entries</span>
            </div>
            <h3 className="display">Operations</h3>
            <ul className="punch">
              {skills.operations.map((s, i) => (
                <li key={s}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel ability reveal" data-line="branch" style={{ transitionDelay: "100ms" }}>
            <div className="ability-head mono">
              <span>Branch timeline</span>
              <span>{skills.creative.length} entries</span>
            </div>
            <h3 className="display">Creative</h3>
            <ul className="punch">
              {skills.creative.map((s, i) => (
                <li key={s}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
