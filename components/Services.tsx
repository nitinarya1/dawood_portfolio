"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { services } from "@/data/profile";
import { ServiceIcon } from "./icons";
import { SectionHead } from "./Reveal";

function TiltCard({ s, i }: { s: (typeof services)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x);
    my.set(y);
    if (glowRef.current) {
      glowRef.current.style.left = `${x * 100}%`;
      glowRef.current.style.top = `${y * 100}%`;
    }
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className="svc"
      style={{ rotateX, rotateY }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      data-cursor
    >
      <div className="svc-border" />
      <div className="svc-inner">
        <div className="svc-glow" ref={glowRef} />
        <div className="svc-head">
          <motion.div
            className="svc-icon"
            whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <ServiceIcon k={s.key} />
          </motion.div>
          <span className="svc-uni">UNIVERSE {s.universe}</span>
        </div>
        <h3>{s.name}</h3>
        <p>{s.blurb}</p>
        <ul className="svc-list">
          {s.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className="svc-tools">
          {s.tools.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="section" id="universes">
      <div className="container">
        <SectionHead
          eyebrow="The creative multiverse"
          title={
            <>
              Six universes. <span className="amber">One variant.</span>
            </>
          }
          sub="The side hustle — every service runs with the same SLA mindset as the day job: clear scope, clean hand-offs, on-time delivery."
        />
        <div className="services-grid">
          {services.map((s, i) => (
            <TiltCard key={s.key} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
