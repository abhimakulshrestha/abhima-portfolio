// Machine-readable lines along the bottom of a passport or visa page.
export default function Mrz({ lines, className = "" }: { lines: readonly string[]; className?: string }) {
  return (
    <div className={`font-mono text-[2.55cqw] leading-[1.5] tracking-[0.06em] whitespace-nowrap opacity-75 ${className}`} aria-hidden>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}
