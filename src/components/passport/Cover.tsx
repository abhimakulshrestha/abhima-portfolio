import { profile } from "@/data/profile";

type Props = { open: boolean; onOpen: () => void };

export default function Cover({ open, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={open}
      aria-label="Open passport"
      className="leather absolute inset-0 flex flex-col items-center justify-between rounded-r-xl rounded-l-sm px-8 py-12 text-center shadow-[8px_12px_40px_rgb(0_0_0/0.55)] [backface-visibility:hidden] disabled:cursor-default"
    >
      <span className="absolute inset-y-0 left-3 w-px bg-black/40" aria-hidden />

      <p className="foil font-serif text-[1.65rem] leading-tight tracking-[0.18em]">
        DEVELOPER
        <br />
        PASSPORT
      </p>

      <Emblem />

      <div className="space-y-4">
        <p className="foil font-serif text-2xl italic">
          {profile.givenNames} {profile.surname}
        </p>
        <ChipMark />
      </div>
    </button>
  );
}

function Emblem() {
  return (
    <svg viewBox="0 0 160 160" className="w-40 text-foil drop-shadow-[0_1px_0_rgb(0_0_0/0.4)]" aria-hidden>
      <g fill="none" stroke="currentColor">
        <circle cx="80" cy="80" r="74" strokeWidth="2" />
        <circle cx="80" cy="80" r="66" strokeWidth="0.75" strokeDasharray="2 4" />
        {Array.from({ length: 24 }, (_, i) => (
          <line
            key={i}
            x1="80"
            y1="20"
            x2="80"
            y2="30"
            strokeWidth="1.25"
            transform={`rotate(${i * 15} 80 80)`}
          />
        ))}
        <circle cx="80" cy="80" r="44" strokeWidth="1.5" />
        <path d="M66 64 L52 80 L66 96 M94 64 L108 80 L94 96 M86 58 L74 102" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// The standard biometric-chip symbol printed on e-passports.
function ChipMark() {
  return (
    <svg viewBox="0 0 44 28" className="mx-auto w-11 text-foil" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="1" width="42" height="26" rx="2" />
        <circle cx="22" cy="14" r="6" />
        <line x1="1" y1="14" x2="16" y2="14" />
        <line x1="28" y1="14" x2="43" y2="14" />
      </g>
    </svg>
  );
}
