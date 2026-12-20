import Sheet from "@/components/ui/Sheet";
import Stamp from "@/components/ui/Stamp";
import { numbers } from "@/data/profile";

// Bold yellow page with the two biggest numbers.
export function NumbersHero({ page }: { page: number }) {
  return (
    <Sheet tone="sun" page={page} label="By the numbers">
      <p className="display text-[30cqw]">{numbers.hero.value}</p>
      <p className="mt-[2cqw] max-w-[70cqw] font-serif text-[6cqw] leading-tight">{numbers.hero.label}</p>
      <span className="my-[6cqw] h-[0.5cqw] w-[14cqw] bg-ink" aria-hidden />
      <p className="display text-[17cqw]">{numbers.second.value}</p>
      <p className="mt-[1.5cqw] max-w-[60cqw] text-[3.3cqw]">{numbers.second.label}</p>
    </Sheet>
  );
}

// Ledger of results with coloured tags.
export function NumbersList({ page }: { page: number }) {
  return (
    <Sheet page={page}>
      <p className="font-serif text-[7.5cqw] leading-tight">
        My work,
        <br />
        by the numbers.
      </p>
      <ul className="mt-[5cqw] divide-y divide-ink/15 border-y border-ink/15">
        {numbers.list.map((n) => (
          <li key={n.label} className="flex items-center justify-between gap-[3cqw] py-[3cqw]">
            <span className="display text-[13cqw]">{n.value}</span>
            <span className="flex flex-col items-end gap-[1cqw] text-right">
              <span className={`rounded-full px-[2.6cqw] py-[0.6cqw] text-[2.5cqw] font-semibold ${n.tone}`}>{n.tag}</span>
              <span className="text-[3cqw] text-ink-soft">{n.label}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-end justify-between">
        <p className="max-w-[44cqw] text-[2.8cqw] text-ink-soft">Measured on real users, real matches and real client dashboards.</p>
        <Stamp ink="green" shape="circle" rotate={-14} className="w-[24cqw]">
          <span className="display text-[4cqw]">Verified</span>
          <span className="font-mono text-[2.2cqw]">2023–26</span>
        </Stamp>
      </div>
    </Sheet>
  );
}
