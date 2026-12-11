"use client";

import { useEffect, useState } from "react";
import { caseFiles, services, stones, type ServiceKey } from "@/data/profile";
import { Barcode, Gem } from "./art";
import { ServiceIcon } from "./icons";
import { FILTER_EVENT } from "./InfinityStones";
import SectionHead from "./SectionHead";

type Filter = "all" | ServiceKey;
type CaseFile = (typeof caseFiles)[number];

const serviceName = (k: ServiceKey) => services.find((s) => s.key === k)?.name ?? k;
const SHORT: Record<ServiceKey, string> = {
  events: "Events",
  video: "Video",
  design: "Design",
  photo: "Photo",
  social: "Social",
  pr: "PR",
};

function Folder({ c, onOpen }: { c: CaseFile; onOpen: () => void }) {
  const st = stones[c.category];
  return (
    <button className="folder" onClick={onOpen} style={{ ["--c" as string]: st.color }}>
      <span className="folder-tab mono">{c.id}</span>
      <span className="folder-paper">
        <span className="folder-top mono">
          <i className="dot" aria-hidden /> {st.name} · {serviceName(c.category)}
        </span>
        {c.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.image} alt="" className="folder-img" />
        ) : (
          <span className="folder-icon" aria-hidden>
            <ServiceIcon k={c.category} />
          </span>
        )}
        <span className="folder-title">{c.title}</span>
        <span className="folder-sum">{c.summary}</span>
        <span className="folder-foot mono">
          <span>{c.meta}</span>
          <span className="open">Open file →</span>
        </span>
      </span>
    </button>
  );
}

export default function CaseFiles() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<CaseFile | null>(null);
  const list = filter === "all" ? caseFiles : caseFiles.filter((c) => c.category === filter);

  useEffect(() => {
    const onFilter = (e: Event) => setFilter((e as CustomEvent<ServiceKey>).detail);
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="section" id="cases">
      <div className="wrap">
        <SectionHead
          file="File 05 · Case files"
          title="Briefs from the branch"
          kicker="The kinds of jobs this variant takes on after hours. Filter by stone."
        />

        <div className="reveal">
          <div className="filters" role="tablist" aria-label="Filter case files by stone">
            <button role="tab" aria-selected={filter === "all"} onClick={() => setFilter("all")}>
              All files
            </button>
            {services.map((s) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={filter === s.key}
                onClick={() => setFilter(s.key)}
                style={{ ["--c" as string]: stones[s.key].color }}
              >
                <i className="dot" aria-hidden /> {SHORT[s.key]}
              </button>
            ))}
          </div>

          <div className="folders">
            {list.map((c) => (
              <Folder key={`${filter}-${c.id}`} c={c} onOpen={() => setOpen(c)} />
            ))}
          </div>

          <p className="cases-note mono">
            Have a brief like these? <a href="#contact">Send it through a time door →</a>
          </p>
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)}>
          <div
            className="dossier"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={(e) => e.stopPropagation()}
            style={{ ["--c" as string]: stones[open.category].color }}
          >
            <div className="dossier-head mono">
              <span>Case file {open.id}</span>
              <button className="dossier-x" onClick={() => setOpen(null)} aria-label="Close file">
                ✕
              </button>
            </div>
            <div className="dossier-body">
              <Gem
                id={`gem-modal-${open.id}`}
                color={stones[open.category].color}
                glow={stones[open.category].glow}
                sides={stones[open.category].sides}
                stretch={stones[open.category].stretch}
                size={72}
                className="dossier-gem"
              />
              <span className="mono dossier-kind">
                {stones[open.category].name} · {serviceName(open.category)}
              </span>
              <h3 className="dossier-title">{open.title}</h3>
              <p>{open.summary}</p>
              <dl className="dossier-meta mono">
                <div>
                  <dt>Scope</dt>
                  <dd>{open.meta}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>Open for new briefs</dd>
                </div>
              </dl>
              <span className="stamp dossier-stamp" aria-hidden>
                Open
                <br />
                for briefs
              </span>
              <div className="btn-row">
                {open.link && (
                  <a href={open.link} target="_blank" rel="noreferrer" className="btn btn-dark">
                    View project ↗
                  </a>
                )}
                <a href="#contact" className="btn btn-dark" onClick={() => setOpen(null)}>
                  Start something similar →
                </a>
              </div>
              <Barcode value={open.id + open.title} className="barcode dossier-code" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
