/** A horned helm: two long horns sweeping up from a small crown. */
export function Horns({ size = 28, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={style} aria-hidden>
      <g fill="var(--gold)" stroke="var(--line)" strokeWidth="3" strokeLinejoin="round">
        <path d="M24 41 C 15 33, 7 20, 11 3 C 15 15, 22 24, 31 32 Z" />
        <path d="M40 41 C 49 33, 57 20, 53 3 C 49 15, 42 24, 33 32 Z" />
        <path d="M17 45 C 22 34, 42 34, 47 45 L 47 55 C 40 51, 24 51, 17 55 Z" />
      </g>
      <path d="M32 38 L 32 52" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** One golden main line with branches splitting off it. */
export function TimelineArt({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" className={className} style={style} aria-hidden fill="none">
      <g stroke="var(--gold)" strokeLinecap="round">
        <path d="M0 150 C 200 150, 320 140, 520 150 S 900 160, 1200 140" strokeWidth="4" />
        <path d="M300 146 C 360 110, 420 80, 520 70 S 640 60, 700 30" strokeWidth="2" opacity="0.7" />
        <path d="M640 152 C 700 190, 760 210, 860 215 S 1000 230, 1080 250" strokeWidth="2" opacity="0.7" />
        <path d="M860 150 C 900 120, 960 100, 1040 96" strokeWidth="1.6" strokeDasharray="4 8" opacity="0.6" />
        <path d="M120 150 C 160 180, 200 200, 260 205" strokeWidth="1.6" strokeDasharray="4 8" opacity="0.6" />
      </g>
      <g fill="var(--gold)">
        <circle cx="300" cy="146" r="6" />
        <circle cx="640" cy="152" r="6" />
        <circle cx="860" cy="150" r="5" />
        <circle cx="120" cy="150" r="5" />
        <circle cx="700" cy="30" r="4" />
        <circle cx="1080" cy="250" r="4" />
      </g>
    </svg>
  );
}
