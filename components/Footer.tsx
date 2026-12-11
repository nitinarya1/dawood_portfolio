import { credit, profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row caps">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span>No timelines were pruned in the making of this site.</span>
        <a href="#top">Back to top ↑</a>
      </div>
      <div className="wrap footer-credit">
        <span className="caps">
          Crafted with 💚 by <strong>{credit.name}</strong>
        </span>
        <span className="footer-credit-links">
          {credit.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn">
              <span aria-hidden="true">{l.emoji}</span> {l.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
