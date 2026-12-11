export default function SectionHead({ num, title, kicker }: { num: string; title: string; kicker?: string }) {
  return (
    <div className="section-head reveal">
      <span className="issue-tag">File №{num}</span>
      <div className="section-title-row">
        <h2 className="title-pop section-title">{title}</h2>
        {kicker && <span className="caps section-kicker">{kicker}</span>}
      </div>
    </div>
  );
}
