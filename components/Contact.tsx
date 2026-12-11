"use client";

import { useState } from "react";
import { profile, services } from "@/data/profile";
import SectionHead from "./SectionHead";

function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Operations / Onboarding");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${topic} — ${name || "Hello"}`;
    const body = `${msg}\n\n— ${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="panel form" onSubmit={submit}>
      <h3 className="comic">Drop a line</h3>
      <div className="field">
        <label className="caps" htmlFor="cf-name">
          Your name
        </label>
        <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
      </div>
      <div className="field">
        <label className="caps" htmlFor="cf-topic">
          What&apos;s it about?
        </label>
        <select id="cf-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Operations / Onboarding</option>
          {services.map((s) => (
            <option key={s.key}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label className="caps" htmlFor="cf-msg">
          Message
        </label>
        <textarea id="cf-msg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell me about the project…" required />
      </div>
      <button type="submit" className="btn btn-primary">
        Send it →
      </button>
    </form>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <SectionHead num="07" title="Open a Time Door" />
        <div className="contact-grid">
          <div className="panel signal reveal">
            <span className="caption">Hiring? Planning an event? Need a reel cut?</span>
            <h3 className="title-pop">Let&apos;s make it happen.</h3>
            <p>
              Open to operations and onboarding roles, and to freelance work in events, video, design, photo, social media
              and PR. I usually reply within a day.
            </p>
            <div className="btn-row">
              <a href={`mailto:${profile.email}`} className="btn btn-yellow">
                ✉ Email me
              </a>
              <button onClick={copy} className="btn" aria-live="polite">
                {copied ? "Copied!" : profile.email}
              </button>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
                LinkedIn ↗
              </a>
              {profile.phone && (
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="btn">
                  {profile.phone}
                </a>
              )}
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
