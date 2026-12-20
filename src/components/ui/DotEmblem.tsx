// "</>" drawn as a dot-matrix print, like a foil emblem on a passport cover.
export default function DotEmblem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <pattern id="dots" width="3.4" height="3.4" patternUnits="userSpaceOnUse">
          <circle cx="1.7" cy="1.7" r="1.15" fill="currentColor" />
        </pattern>
        <mask id="glyph">
          <g fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
            <path d="M33 28 L13 50 L33 72" />
            <path d="M67 28 L87 50 L67 72" />
            <path d="M58 20 L42 80" />
          </g>
        </mask>
      </defs>
      <rect width="100" height="100" fill="url(#dots)" mask="url(#glyph)" />
    </svg>
  );
}
