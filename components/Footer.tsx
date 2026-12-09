import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Ops Lead by day · Creator by night</span>
        <span>
          <a href={`mailto:${profile.email}`}>Email</a> ·{" "}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>{" "}
          · <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
