/** Static decoration: a few branching timeline lines, like a fork in the multiverse. */
export default function BranchArt({ size = 280, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" className={className} style={style} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M0 40 C 50 40, 70 40, 100 60 S 160 100, 200 100" />
        <path d="M100 60 C 120 40, 150 30, 200 30" />
        <path d="M0 90 C 40 90, 60 110, 90 130 S 150 160, 200 170" />
        <path d="M90 130 C 110 120, 140 118, 200 130" strokeDasharray="3 5" />
        <path d="M0 150 C 30 150, 50 160, 70 190" />
      </g>
      <g fill="currentColor">
        <circle cx="100" cy="60" r="3.5" />
        <circle cx="90" cy="130" r="3.5" />
        <circle cx="200" cy="30" r="2.5" />
        <circle cx="70" cy="190" r="2.5" />
      </g>
    </svg>
  );
}
