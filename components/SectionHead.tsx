export default function SectionHead({
  tag,
  title,
  sub,
  amber = false,
}: {
  tag: string;
  title: React.ReactNode;
  sub?: string;
  amber?: boolean;
}) {
  return (
    <div className="section-head reveal">
      <span className={`tag${amber ? " amber" : ""}`}>{tag}</span>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}
