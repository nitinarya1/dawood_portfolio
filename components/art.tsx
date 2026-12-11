import type { CSSProperties } from "react";

type Pt = [number, number];
const f = (p: Pt) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;

/**
 * A cut gemstone drawn from a regular polygon: an outer girdle, a raised table,
 * and the facets between them lit from the top-left.
 */
export function Gem({
  id,
  color,
  glow,
  sides,
  stretch = 1,
  size = 96,
  className,
  style,
}: {
  id: string;
  color: string;
  glow: string;
  sides: number;
  stretch?: number;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const rx = stretch > 1 ? 40 / stretch : 40;
  const ry = stretch < 1 ? 40 * stretch : 40;
  const step = (Math.PI * 2) / sides;
  const start = -Math.PI / 2 + (sides % 4 === 0 ? step / 2 : 0);
  const outer: Pt[] = [];
  const inner: Pt[] = [];
  for (let i = 0; i < sides; i++) {
    const a = start + i * step;
    outer.push([50 + Math.cos(a) * rx, 50 + Math.sin(a) * ry]);
    inner.push([47 + Math.cos(a) * rx * 0.5, 45 + Math.sin(a) * ry * 0.5]);
  }
  const light = (-3 * Math.PI) / 4;
  const facets = outer.map((p, i) => {
    const j = (i + 1) % sides;
    const mid = start + (i + 0.5) * step;
    const b = Math.cos(mid - light);
    return {
      d: `M${f(p)} L${f(outer[j])} L${f(inner[j])} L${f(inner[i])} Z`,
      fill: b > 0 ? "#ffffff" : "#000000",
      opacity: Math.abs(b) * (b > 0 ? 0.32 : 0.4),
    };
  });

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id={`${id}-body`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor={glow} />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={`${id}-table`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={glow} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <polygon points={outer.map(f).join(" ")} fill={`url(#${id}-body)`} />
      {facets.map((fc, i) => (
        <path key={i} d={fc.d} fill={fc.fill} opacity={fc.opacity} />
      ))}
      <polygon points={inner.map(f).join(" ")} fill={`url(#${id}-table)`} opacity="0.85" />
      <polygon points={outer.map(f).join(" ")} fill="none" stroke={glow} strokeOpacity="0.7" strokeWidth="1" />
      <path d="M38 33 l2 -7 l2 7 l7 2 l-7 2 l-2 7 l-2 -7 l-7 -2 z" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}

/** The archive emblem: a clock ring cut by the Sacred Timeline, with one branch escaping it. */
export function Emblem({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden fill="none">
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="3" />
      <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4" />
      <path d="M2 34 H62" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M30 34 C 38 34, 42 22, 54 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="30" cy="34" r="4" fill="currentColor" />
    </svg>
  );
}

/** Branch paths for the multiverse backdrop: one main strand, many branches. */
const STRANDS: { d: string; w: number; dur: number; delay: number }[] = [
  { d: "M-40 560 C 200 540, 360 600, 560 560 S 900 500, 1100 540 S 1440 560, 1660 500", w: 3, dur: 9, delay: 0 },
  { d: "M260 566 C 330 520, 380 420, 520 380 S 760 330, 900 220 S 1100 120, 1660 90", w: 1.6, dur: 11, delay: 1.5 },
  { d: "M520 562 C 600 620, 660 700, 820 730 S 1120 760, 1660 860", w: 1.6, dur: 12, delay: 3 },
  { d: "M760 528 C 840 470, 920 440, 1040 430 S 1300 400, 1660 330", w: 1.2, dur: 10, delay: 0.8 },
  { d: "M900 220 C 980 260, 1060 280, 1200 270 S 1460 250, 1660 220", w: 1, dur: 13, delay: 4 },
  { d: "M1100 540 C 1160 600, 1240 640, 1380 650 S 1560 660, 1660 690", w: 1.2, dur: 10, delay: 2.2 },
  { d: "M120 552 C 170 600, 210 680, 300 760 S 420 880, 460 960", w: 1, dur: 14, delay: 5 },
  { d: "M380 590 C 420 460, 360 300, 420 180 S 520 20, 560 -40", w: 1, dur: 15, delay: 2.6 },
  { d: "M820 730 C 880 800, 960 860, 1080 900", w: 0.8, dur: 9, delay: 6 },
  { d: "M1300 410 C 1360 360, 1420 300, 1520 280", w: 0.8, dur: 8, delay: 3.6 },
];

const KNOTS: Pt[] = [
  [260, 566],
  [520, 562],
  [760, 528],
  [900, 220],
  [1100, 540],
  [120, 552],
  [380, 590],
  [820, 730],
  [1300, 410],
];

export function Multiverse({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden fill="none">
      <defs>
        <filter id="mv-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#mv-glow)" strokeLinecap="round">
        {STRANDS.map((s, i) => (
          <path key={`b${i}`} d={s.d} stroke="var(--strand)" strokeWidth={s.w} opacity={i === 0 ? 0.9 : 0.42} />
        ))}
        {STRANDS.map((s, i) => (
          <path
            key={`p${i}`}
            d={s.d}
            pathLength={1000}
            className="mv-pulse"
            stroke="var(--strand-hot)"
            strokeWidth={s.w + 1}
            style={{ animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
          />
        ))}
      </g>
      <g fill="var(--strand-hot)">
        {KNOTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i < 2 ? 5 : 3.5} className="mv-knot" style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>
    </svg>
  );
}

/** A thin barcode strip, generated from a string so it is stable between renders. */
export function Barcode({ value, className }: { value: string; className?: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < value.length * 3; i++) {
    const c = value.charCodeAt(i % value.length) + i * 7;
    const w = (c % 3) + 1;
    if (c % 5 !== 0) bars.push({ x, w });
    x += w + 1 + (c % 2);
  }
  return (
    <svg viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" className={className} aria-hidden>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y="0" width={b.w} height="20" fill="currentColor" />
      ))}
    </svg>
  );
}
