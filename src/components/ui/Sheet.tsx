import type { ReactNode } from "react";

const tones = {
  paper: "paper-sheet text-ink",
  coral: "bg-coral text-ink",
  sun: "bg-sun text-ink",
  mint: "bg-mint text-ink",
  sky: "bg-sky text-ink",
  night: "bg-night text-paper",
  cover: "leather text-white",
} as const;

export type Tone = keyof typeof tones;

type Props = {
  tone?: Tone;
  page?: number;
  label?: string;
  children: ReactNode;
  className?: string;
};

// One passport page. All sizes inside use cqw so a page scales as a single unit.
export default function Sheet({ tone = "paper", page, label, children, className = "" }: Props) {
  return (
    <div className={`relative flex h-full flex-col p-[7cqw] pb-[9cqw] text-[3.3cqw] leading-[1.45] ${tones[tone]} ${className}`}>
      {label && <Pill>{label}</Pill>}
      {children}
      {page !== undefined && (
        <span className="absolute bottom-[3.2cqw] left-1/2 -translate-x-1/2 font-mono text-[2.4cqw] opacity-50">{page}</span>
      )}
    </div>
  );
}

// Small rounded section marker in the top-left of a page.
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="mb-[4cqw] inline-flex items-center gap-[1.4cqw] self-start rounded-full border border-current/25 px-[2.4cqw] py-[0.8cqw] text-[2.5cqw] font-medium">
      <span className="flex gap-[0.6cqw]" aria-hidden>
        <span className="size-[1.4cqw] rounded-full bg-current" />
        <span className="size-[1.4cqw] rounded-full border border-current" />
      </span>
      {children}
    </span>
  );
}
