"use client";

import { useEffect, useRef } from "react";

type Branch = {
  x: number;
  y: number;
  angle: number;
  speed: number;
  life: number;
  width: number;
  hue: "green" | "amber";
  drift: number;
};

type Star = { x: number; y: number; z: number; tw: number };

/**
 * Fixed background: branching timelines that grow, wobble and split,
 * drawn over a slow-drifting starfield. Trails fade by painting the
 * background colour at low alpha each frame.
 */
export default function MultiverseCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let colors = readColors();
    const mouse = { x: 0.5, y: 0.5 };
    const branches: Branch[] = [];
    let stars: Star[] = [];

    function readColors() {
      const s = getComputedStyle(document.documentElement);
      return {
        fade: s.getPropertyValue("--canvas-fade").trim() || "4, 8, 6",
        green: s.getPropertyValue("--green").trim() || "#3dff8b",
        amber: s.getPropertyValue("--amber").trim() || "#ffb02e",
        ink: s.getPropertyValue("--ink").trim() || "#e3f6e8",
        dark: document.documentElement.getAttribute("data-theme") === "dark",
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        tw: Math.random() * Math.PI * 2,
      }));
      ctx!.fillStyle = `rgb(${colors.fade})`;
      ctx!.fillRect(0, 0, w, h);
    }

    function spawn(fromEdge = true, parent?: Branch) {
      if (branches.length > 46) return;
      if (parent) {
        branches.push({
          ...parent,
          angle: parent.angle + (Math.random() > 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.5),
          life: parent.life * 0.7,
          width: Math.max(0.5, parent.width * 0.75),
          hue: Math.random() > 0.8 ? "amber" : parent.hue,
        });
        return;
      }
      const fromLeft = Math.random() > 0.35;
      branches.push({
        x: fromEdge ? (fromLeft ? -10 : Math.random() * w) : Math.random() * w,
        y: fromEdge ? (fromLeft ? Math.random() * h : h + 10) : Math.random() * h,
        angle: fromLeft ? (Math.random() - 0.5) * 0.6 : -Math.PI / 2 + (Math.random() - 0.5) * 0.6,
        speed: 1.2 + Math.random() * 1.6,
        life: 380 + Math.random() * 420,
        width: 1 + Math.random() * 1.4,
        hue: Math.random() > 0.82 ? "amber" : "green",
        drift: (Math.random() - 0.5) * 0.02,
      });
    }

    function frame(t: number) {
      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = `rgba(${colors.fade}, ${colors.dark ? 0.08 : 0.1})`;
      ctx!.fillRect(0, 0, w, h);

      // stars
      const px = (mouse.x - 0.5) * 30;
      const py = (mouse.y - 0.5) * 30;
      ctx!.fillStyle = colors.ink;
      for (const s of stars) {
        s.x -= 0.08 * s.z;
        if (s.x < -5) s.x = w + 5;
        const a = (Math.sin(t * 0.002 + s.tw) * 0.5 + 0.5) * 0.6 * s.z;
        ctx!.globalAlpha = colors.dark ? a : a * 0.5;
        ctx!.fillRect(s.x + px * s.z, s.y + py * s.z, s.z * 1.6, s.z * 1.6);
      }
      ctx!.globalAlpha = 1;

      // branches
      if (colors.dark) ctx!.globalCompositeOperation = "lighter";
      for (let i = branches.length - 1; i >= 0; i--) {
        const b = branches[i];
        const nx = b.x + Math.cos(b.angle) * b.speed;
        const ny = b.y + Math.sin(b.angle) * b.speed;
        b.angle += Math.sin(t * 0.001 + i) * 0.012 + b.drift;
        const col = b.hue === "green" ? colors.green : colors.amber;

        ctx!.strokeStyle = col;
        ctx!.lineWidth = b.width;
        ctx!.globalAlpha = colors.dark ? 0.75 : 0.55;
        ctx!.beginPath();
        ctx!.moveTo(b.x, b.y);
        ctx!.lineTo(nx, ny);
        ctx!.stroke();

        // glowing head
        ctx!.globalAlpha = colors.dark ? 0.9 : 0.6;
        ctx!.fillStyle = col;
        ctx!.beginPath();
        ctx!.arc(nx, ny, b.width + 0.8, 0, Math.PI * 2);
        ctx!.fill();

        b.x = nx;
        b.y = ny;
        b.life -= 1;

        if (Math.random() < 0.006 && b.life > 120) spawn(false, b);

        if (b.life <= 0 || b.x > w + 40 || b.y < -40 || b.y > h + 40 || b.x < -40) {
          // nexus burst at the end of a branch
          if (b.life <= 0 && b.x > 0 && b.x < w && b.y > 0 && b.y < h) {
            ctx!.globalAlpha = 0.5;
            ctx!.strokeStyle = col;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.arc(b.x, b.y, 6, 0, Math.PI * 2);
            ctx!.stroke();
          }
          branches.splice(i, 1);
        }
      }
      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "source-over";

      if (branches.length < 14 && Math.random() < 0.06) spawn(true);
      raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / w;
      mouse.y = e.clientY / h;
    };

    const observer = new MutationObserver(() => {
      colors = readColors();
      ctx.fillStyle = `rgb(${colors.fade})`;
      ctx.fillRect(0, 0, w, h);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    if (reduced) {
      // static constellation for reduced motion
      for (let i = 0; i < 8; i++) spawn(false);
      for (let k = 0; k < 300; k++) frame(k * 16);
      cancelAnimationFrame(raf);
    } else {
      for (let i = 0; i < 8; i++) spawn(false);
      raf = requestAnimationFrame(frame);
    }

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduced) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="multiverse-canvas" aria-hidden="true" />;
}
