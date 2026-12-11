"use client";

import { useState } from "react";
import { profile, services } from "@/data/profile";
import SectionHead from "./SectionHead";

function Pad() {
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
    <form className="pad" onSubmit={submit}>
      <div className="pad-top mono">
        <span>Time door controller</span>
        <span className="pad-led" aria-hidden />
      </div>
      <div className="pad-screen crt-screen">
        <div className="field">
          <label className="crt" htmlFor="td-name">
            &gt; Origin (your name)
          </label>
          <input id="td-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required autoComplete="name" />
        </div>
        <div className="field">
          <label className="crt" htmlFor="td-topic">
            &gt; Destination
          </label>
          <select id="td-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>Operations / Onboarding</option>
            {services.map((s) => (
              <option key={s.key}>{s.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="crt" htmlFor="td-msg">
            &gt; Message
          </label>
          <textarea id="td-msg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell me about the role or the project…" required />
        </div>
      </div>
      <button type="submit" className="btn btn-primary pad-go">
        Open the door →
      </button>
      <p className="pad-note mono">Opens your email app with the message filled in.</p>
    </form>
  );
}

export default function TimeDoor() {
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
        <SectionHead file="File 07 · Exit" title="Open a time door" kicker="Hiring? Planning an event? Need a reel cut? Step through." />
        <div className="door-grid">
          <div className="door-side reveal">
            <div className="door" aria-hidden>
              <span className="door-light" />
              <span className="door-frame" />
            </div>
            <div className="door-copy">
              <p>
                Open to operations and onboarding roles, and to freelance work in events, video, design, photo, social media
                and PR. Replies usually arrive within a day, on whichever timeline is active.
              </p>
              <div className="btn-row">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  Email me
                </a>
                <button onClick={copy} className="btn" aria-live="polite">
                  {copied ? "Copied to clipboard" : profile.email}
                </button>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  LinkedIn ↗
                </a>
                {profile.phone && (
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="btn btn-ghost">
                    {profile.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <Pad />
          </div>
        </div>
      </div>
    </section>
  );
}
