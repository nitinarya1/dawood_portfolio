"use client";

import { useEffect, useState } from "react";
import { caseFiles, services, type ServiceKey } from "@/data/profile";
import { ServiceIcon } from "./icons";
import SectionHead from "./SectionHead";

type Filter = "all" | ServiceKey;
type CaseFile = (typeof caseFiles)[number];

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "events", label: "Events" },
  { key: "video", label: "Video" },
  { key: "design", label: "Design" },
  { key: "photo", label: "Photo" },
  { key: "social", label: "Social" },
  { key: "pr", label: "PR" },
];

/** Deterministic cover art so each case file looks distinct without an image. */
function artFor(id: string, category: ServiceKey) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = (n: number) => ((h >> n) & 0xff) / 255;
  const palettes: Record<ServiceKey, [string, string, string]> = {
    events: ["#2fbf71", "#e8952a", "#0b1a12"],
    video: ["#e8952a", "#d1553a", "#170e07"],
    design: ["#2fbf71", "#2aa8a0", "#08140f"],
    photo: ["#e0b45a", "#2fbf71", "#14110a"],
    social: ["#6cc23a", "#2a9fc9", "#071312"],
    pr: ["#e8952a", "#2fbf71", "#15100a"],
  };
  const [a, b, base] = palettes[category];
  const x1 = Math.round(r(0) * 70 + 15);
  const y1 = Math.round(r(8) * 70 + 15);
  const x2 = Math.round(r(16) * 70 + 15);
  return [
    `radial-gradient(circle at ${x1}% ${y1}%, ${a}aa 0%, transparent 45%)`,
    `radial-gradient(circle at ${x2}% ${100 - y1}%, ${b}88 0%, transparent 50%)`,
    base,
  ].join(",");
}

function Cover({ c }: { c: CaseFile }) {
  return (
    <div className="case-art" style={c.image ? undefined : { background: artFor(c.id, c.category) }}>
      {c.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.image} alt="" />
      ) : (
        <span className="glyph">
          <ServiceIcon k={c.category} />
        </span>
      )}
      <span className="case-uni">{services.find((s) => s.key === c.category)?.universe}</span>
      <span className="case-id">{c.id}</span>
    </div>
  );
}

export default function CaseFiles() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<CaseFile | null>(null);
  const list = filter === "all" ? caseFiles : caseFiles.filter((c) => c.category === filter);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="section" id="cases">
      <div className="container">
        <SectionHead
          tag="Case files"
          title={
            <>
              Work from <em>every</em> universe
            </>
          }
          sub="Filter by type and open a file for the details."
        />

        <div className="reveal">
          <div className="tabs" role="tablist" aria-label="Filter case files">
            {FILTERS.map((f) => (
              <button key={f.key} role="tab" aria-selected={filter === f.key} className="tab" onClick={() => setFilter(f.key)}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="cases-grid">
            {list.map((c) => (
              <button key={`${filter}-${c.id}`} className="panel panel-hover case" onClick={() => setOpen(c)}>
                <Cover c={c} />
                <div className="case-body">
                  <span className="case-meta">{c.meta}</span>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)}>
          <div
            className="panel modal"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={(e) => e.stopPropagation()}
          >
            <Cover c={open} />
            <div className="modal-body">
              <span className="case-meta">
                {open.id} · {services.find((s) => s.key === open.category)?.name}
              </span>
              <h3>{open.title}</h3>
              <p className="muted">{open.summary}</p>
              <p className="mono" style={{ fontSize: 13 }}>
                {open.meta}
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
                {open.link && (
                  <a href={open.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                    View project ↗
                  </a>
                )}
                <a href="#contact" className="btn" onClick={() => setOpen(null)}>
                  Start something similar
                </a>
                <button className="btn" onClick={() => setOpen(null)}>
                  Close ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
