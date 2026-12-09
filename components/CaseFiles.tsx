"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { caseFiles, services, type ServiceKey } from "@/data/profile";
import { ServiceIcon } from "./icons";
import { SectionHead } from "./Reveal";

type Filter = "all" | ServiceKey;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "events", label: "Events" },
  { key: "video", label: "Video" },
  { key: "design", label: "Design" },
  { key: "photo", label: "Photo" },
  { key: "social", label: "Social" },
  { key: "pr", label: "PR" },
];

/** Deterministic generative cover art so every case file looks unique without images. */
function artFor(id: string, category: ServiceKey) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = (n: number) => ((h >> n) & 0xff) / 255;
  const palettes: Record<ServiceKey, [string, string, string]> = {
    events: ["#3dff8b", "#ffb02e", "#06140c"],
    video: ["#ffb02e", "#ff5d3d", "#140a04"],
    design: ["#3dff8b", "#2ee6d6", "#04120f"],
    photo: ["#ffd27a", "#3dff8b", "#0f0d05"],
    social: ["#7dff3d", "#3dd1ff", "#051010"],
    pr: ["#ffb02e", "#3dff8b", "#100b04"],
  };
  const [a, b, base] = palettes[category];
  const x1 = Math.round(r(0) * 80 + 10);
  const y1 = Math.round(r(8) * 80 + 10);
  const x2 = Math.round(r(16) * 80 + 10);
  const ang = Math.round(r(4) * 360);
  return [
    `radial-gradient(circle at ${x1}% ${y1}%, ${a}cc 0%, transparent 38%)`,
    `radial-gradient(circle at ${x2}% ${100 - y1}%, ${b}aa 0%, transparent 42%)`,
    `repeating-conic-gradient(from ${ang}deg at 50% 50%, ${base} 0deg 8deg, ${a}14 8deg 10deg)`,
    `repeating-linear-gradient(${ang}deg, transparent 0 22px, ${a}22 22px 23px)`,
    base,
  ].join(",");
}

function Cover({ id, category, image }: { id: string; category: ServiceKey; image?: string }) {
  return (
    <div className="case-art">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="art-layer" style={{ inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <div className="art-layer" style={{ background: artFor(id, category) }} />
      )}
      {!image && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "rgba(255,255,255,0.85)" }}>
          <div style={{ width: 54, height: 54, filter: "drop-shadow(0 0 12px rgba(61,255,139,0.7))" }}>
            <ServiceIcon k={category} />
          </div>
        </div>
      )}
      <span className="case-stamp">{services.find((s) => s.key === category)?.universe}</span>
      <span className="case-id">{id}</span>
    </div>
  );
}

export default function CaseFiles() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<(typeof caseFiles)[number] | null>(null);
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
          eyebrow="Case files"
          title={
            <>
              Records from <em>every</em> universe
            </>
          }
          sub="Filter by universe and open a file for the details."
        />

        <div className="filters" role="tablist" aria-label="Filter case files">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              className={`filter-btn${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
              style={{ isolation: "isolate" }}
            >
              {filter === f.key && (
                <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span>{f.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="cases-grid">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.button
                layout
                key={c.id}
                className="card case"
                onClick={() => setOpen(c)}
                initial={{ opacity: 0, scale: 0.85, rotateX: -25 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
                transition={{ duration: 0.45, delay: i * 0.03 }}
                whileHover={{ y: -8 }}
              >
                <Cover id={c.id} category={c.category} image={c.image} />
                <div className="case-body">
                  <span className="case-meta">{c.meta}</span>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="card modal"
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.6, rotateX: 40, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <Cover id={open.id} category={open.category} image={open.image} />
              <div className="modal-body">
                <span className="case-meta">
                  {open.id} · {services.find((s) => s.key === open.category)?.name}
                </span>
                <h3>{open.title}</h3>
                <p style={{ color: "var(--muted)" }}>{open.summary}</p>
                <p className="mono" style={{ fontSize: 13 }}>
                  {open.meta}
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {open.link && (
                    <a href={open.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                      View project ↗
                    </a>
                  )}
                  <a href="#contact" className="btn btn-ghost" onClick={() => setOpen(null)}>
                    Start something similar
                  </a>
                  <button className="btn btn-ghost modal-close" onClick={() => setOpen(null)}>
                    Close file ✕
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
