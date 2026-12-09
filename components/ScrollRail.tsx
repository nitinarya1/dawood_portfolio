"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";

export default function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(v * 100)));

  return (
    <div className="scroll-rail" aria-hidden>
      <motion.div className="scroll-rail-fill" style={{ scaleY }} />
      <div className="scroll-rail-label">TIMELINE {String(pct).padStart(3, "0")}%</div>
    </div>
  );
}
