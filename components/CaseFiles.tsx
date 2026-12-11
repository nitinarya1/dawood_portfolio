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

const COVER: Record<ServiceKey, { c: string; icon: string }> = {
  events: { c: "var(--gold)", icon: "#1b1206" },
  video: { c: "var(--green)", icon: "#ffffff" },
  design: { c: "var(--panel-2)", icon: "var(--ink)" },
  photo: { c: "var(--gold)", icon: "#1b1206" },
  social: { c: "var(--green)", icon: "#ffffff" },
  pr: { c: "var(--panel-2)", icon: "var(--ink)" },
};

const serviceName = (k: ServiceKey) => services.find((s) => s.key === k)?.name ?? k;

function Cover({ c }: { c: CaseFile }) {
  const look = COVER[c.category];
  return (
    <div className="case-cover" style={{ ["--c" as string]: look.c, color: look.icon }}>
      {c.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <ServiceIcon k={c.category} />
      )}
      <span className="caption">File {c.id}</span>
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
      <div className="wrap">
        <SectionHead num="05" title="Case Files" kicker="The kind of briefs I take on" />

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
              <button key={`${filter}-${c.id}`} className="panel panel-hover case pop" onClick={() => setOpen(c)}>
                <Cover c={c} />
                <div className="case-body">
                  <span className="caps case-meta">
                    {serviceName(c.category)} · {c.meta}
                  </span>
                  <h3 className="comic">{c.title}</h3>
                  <p className="muted">{c.summary}</p>
                </div>
              </button>
            ))}
          </div>

          <p className="cases-note">
            <span className="caps">Got a brief like these? </span>
            <a href="#contact" className="link-pop">
              Tell me about it
            </a>
          </p>
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)}>
          <div className="panel modal pop" role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()}>
            <Cover c={open} />
            <div className="modal-body">
              <span className="caps case-meta">{serviceName(open.category)}</span>
              <h3 className="comic">{open.title}</h3>
              <p>{open.summary}</p>
              <div className="chips" style={{ marginTop: 14 }}>
                {open.meta.split("·").map((m) => (
                  <span key={m} className="chip">
                    {m.trim()}
                  </span>
                ))}
              </div>
              <div className="btn-row">
                {open.link && (
                  <a href={open.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                    View project ↗
                  </a>
                )}
                <a href="#contact" className="btn btn-yellow" onClick={() => setOpen(null)}>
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
