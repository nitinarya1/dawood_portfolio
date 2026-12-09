export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`} aria-hidden>
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
            <span className="star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
