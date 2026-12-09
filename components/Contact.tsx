"use client";

import { useEffect, useRef, useState } from "react";
import { profile, services } from "@/data/profile";
import SectionHead from "./SectionHead";

/** True once the element has scrolled into view. */
function useSeen(ref: React.RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

type Line = { kind: "cmd" | "out"; text: string; href?: string };

const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: `${profile.name} — Ops Team Lead · Creator` },
  { kind: "cmd", text: "locate --variant SDA" },
  { kind: "out", text: `${profile.location} · IST (UTC+5:30)` },
  { kind: "cmd", text: "open channel --email" },
  { kind: "out", text: profile.email, href: `mailto:${profile.email}` },
  { kind: "cmd", text: "open channel --linkedin" },
  { kind: "out", text: profile.linkedinHandle, href: profile.linkedin },
  ...(profile.phone ? [{ kind: "out" as const, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` }] : []),
  { kind: "cmd", text: "status" },
  { kind: "out", text: "Accepting events, edits, design, social & PR projects ✓" },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useSeen(ref);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLineIdx(LINES.length);
  }, []);

  useEffect(() => {
    if (!inView || lineIdx >= LINES.length) return;
    const line = LINES[lineIdx];
    if (line.kind === "out") {
      const id = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 220);
      return () => clearTimeout(id);
    }
    if (charIdx < line.text.length) {
      const id = setTimeout(() => setCharIdx((c) => c + 1), 45);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLineIdx((l) => l + 1);
      setCharIdx(0);
    }, 300);
    return () => clearTimeout(id);
  }, [inView, lineIdx, charIdx]);

  return (
    <div className="panel terminal" ref={ref}>
      <div className="terminal-bar">
        <i />
        <i />
        <i />
        <span>variant@multiverse: ~/contact</span>
      </div>
      <div className="terminal-body" aria-live="polite">
        {LINES.slice(0, lineIdx + 1).map((l, i) => {
          const done = i < lineIdx;
          if (l.kind === "cmd") {
            const text = done ? l.text : l.text.slice(0, charIdx);
            return (
              <div key={i}>
                <span className="p">❯ </span>
                {text}
                {!done && <span className="caret" />}
              </div>
            );
          }
          if (!done && i === lineIdx) return null;
          return (
            <div key={i} className="a">
              {l.href ? (
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {l.text}
                </a>
              ) : (
                l.text
              )}
            </div>
          );
        })}
        {lineIdx >= LINES.length && (
          <div>
            <span className="p">❯ </span>
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}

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
    <form className="panel contact-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-topic">Topic</label>
        <select id="cf-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Operations / Onboarding</option>
          {services.map((s) => (
            <option key={s.key}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell me about the project…" required />
      </div>
      <div className="contact-links">
        <button type="submit" className="btn btn-primary">
          Send message →
        </button>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead
          tag="Contact"
          title={
            <>
              Let&apos;s build something <em>across timelines</em>
            </>
          }
          sub="Hiring for operations and onboarding, or need an event run, a video cut, a brand designed or your socials handled? Send a message."
        />
        <div className="contact-grid">
          <div className="reveal">
            <Terminal />
          </div>
          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
