import { credit, profile } from "@/data/profile";
import { Emblem } from "./art";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span className="footer-brand">
          <Emblem size={26} />
          <span className="mono">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
        </span>
        <span className="mono faint">No timelines were pruned in the making of this site.</span>
        <a href="#top" className="mono">
          Back to top ↑
        </a>
      </div>
      <div className="wrap footer-credit">
        <span className="mono">
          Crafted with 💚 by <strong>{credit.name}</strong>
        </span>
        <span className="footer-credit-links">
          {credit.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              <span aria-hidden="true">{l.emoji}</span> {l.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
