"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const C = 200;
const r2 = (n: number) => Math.round(n * 100) / 100;

function polar(r: number, hour: number) {
  const a = (hour / 24) * Math.PI * 2 - Math.PI / 2;
  return [r2(C + r * Math.cos(a)), r2(C + r * Math.sin(a))] as const;
}

function arc(r: number, from: number, to: number) {
  const [x1, y1] = polar(r, from);
  const [x2, y2] = polar(r, to);
  const large = to - from > 12 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

function istNow() {
  const d = new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + 5.5 * 3600000);
}

/** A 24-hour "timeline clock": highlights the active variant's hours and shows live Bengaluru time. */
export default function TimeDial({ range, label }: { range: [number, number]; label: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(istNow());
    const id = setInterval(() => setNow(istNow()), 1000);
    return () => clearInterval(id);
  }, []);

  const hourFloat = now ? now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600 : 0;
  const [hx, hy] = polar(150, hourFloat);
  const time = now
    ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    : "--:--";

  const ticks = Array.from({ length: 96 }, (_, i) => i);

  return (
    <div className="dial-wrap">
      <svg viewBox="0 0 400 400" aria-hidden>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* outer rotating tick ring */}
        <motion.g
          style={{ originX: "200px", originY: "200px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 120, ease: "linear", repeat: Infinity }}
        >
          <circle cx={C} cy={C} r={192} fill="none" stroke="var(--line-strong)" />
          {ticks.map((i) => {
            const long = i % 4 === 0;
            const a = (i / 96) * Math.PI * 2;
            const r1 = 192;
            const rIn = long ? 178 : 185;
            return (
              <line
                key={i}
                x1={r2(C + r1 * Math.cos(a))}
                y1={r2(C + r1 * Math.sin(a))}
                x2={r2(C + rIn * Math.cos(a))}
                y2={r2(C + rIn * Math.sin(a))}
                stroke={long ? "var(--accent)" : "var(--line-strong)"}
                strokeWidth={long ? 2 : 1}
              />
            );
          })}
        </motion.g>

        {/* counter-rotating dashed ring */}
        <motion.circle
          cx={C}
          cy={C}
          r={168}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity={0.5}
          strokeDasharray="2 10"
          style={{ originX: "200px", originY: "200px" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        />

        {/* orbiting particles */}
        {[0, 1, 2].map((k) => (
          <motion.g
            key={k}
            style={{ originX: "200px", originY: "200px" }}
            animate={{ rotate: k % 2 ? -360 : 360 }}
            transition={{ duration: 10 + k * 6, ease: "linear", repeat: Infinity }}
          >
            <circle cx={C + 168} cy={C} r={3 + k} fill={k === 1 ? "var(--amber)" : "var(--green)"} filter="url(#glow)" />
          </motion.g>
        ))}

        {/* 24h track + active variant arc */}
        <circle cx={C} cy={C} r={150} fill="none" stroke="var(--line)" strokeWidth={10} />
        <motion.path
          key={`${range[0]}-${range[1]}`}
          d={arc(150, range[0], range[1])}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={10}
          strokeLinecap="round"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
        />

        {/* hour labels */}
        {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => {
          const [x, y] = polar(122, h);
          return (
            <text
              key={h}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--muted)"
              fontSize="11"
              fontFamily="var(--font-mono)"
            >
              {String(h).padStart(2, "0")}
            </text>
          );
        })}

        {/* live hand */}
        {now && (
          <g>
            <line x1={C} y1={C} x2={hx} y2={hy} stroke="var(--ink)" strokeWidth={1.5} strokeOpacity={0.7} />
            <circle cx={hx} cy={hy} r={6} fill="var(--ink)" />
            <circle cx={hx} cy={hy} r={12} fill="none" stroke="var(--ink)" strokeOpacity={0.4}>
              <animate attributeName="r" values="6;16;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        )}
      </svg>
      <div className="dial-core">
        <div>
          <div className="dial-time">{time}</div>
          <div className="dial-label">BLR · IST</div>
          <div className="dial-label" style={{ marginTop: 6, color: "var(--accent)" }}>
            {label}
          </div>
        </div>
      </div>
    </div>
  );
}
