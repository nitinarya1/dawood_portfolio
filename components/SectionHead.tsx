/** Section heading styled as an archive file header. */
export default function SectionHead({ file, title, kicker }: { file: string; title: string; kicker?: string }) {
  return (
    <header className="sh reveal">
      <span className="sh-file mono">
        <i aria-hidden /> {file}
      </span>
      <h2 className="display sh-title">{title}</h2>
      {kicker && <p className="sh-kicker">{kicker}</p>}
    </header>
  );
}
