"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer" ref={ref}>
      <motion.div className="footer-big" style={{ x }} aria-hidden>
        {profile.firstName} · {profile.lastName} · {profile.firstName}
      </motion.div>
      <div className="container footer-row">
        <span>© {new Date().getFullYear()} {profile.name} · All timelines reserved</span>
        <span>BLR · {time} IST</span>
        <span>
          <a href={`mailto:${profile.email}`}>Email</a> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> ·{" "}
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
