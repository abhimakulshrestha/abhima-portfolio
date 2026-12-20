import Sheet from "@/components/ui/Sheet";
import Stamp from "@/components/ui/Stamp";
import { education, endorsements } from "@/data/profile";

export function Education({ page }: { page: number }) {
  return (
    <Sheet page={page} label="Endorsements">
      <p className="display text-[13cqw]">Education</p>
      <div className="mt-[5cqw] flex flex-1 flex-col gap-[4cqw]">
        {education.map((e, i) => (
          <article key={e.detail} className="flex flex-1 items-center justify-between gap-[3cqw] rounded-[2cqw] border border-ink/15 bg-white/60 p-[5cqw]">
            <div className="min-w-0">
              <p className="font-mono text-[2.4cqw] text-ink-soft">{e.years}</p>
              <p className="mt-[1cqw] font-serif text-[6cqw] leading-tight">{e.school}</p>
              <p className="text-[3.1cqw]">{e.detail}</p>
            </div>
            <Stamp ink={(["green", "cover", "coral"] as const)[i % 3]} rotate={[-8, 7, -5][i % 3]} index={i} className="shrink-0">
              <span className="display text-[5.4cqw] whitespace-nowrap">{e.score}</span>
            </Stamp>
          </article>
        ))}
      </div>
    </Sheet>
  );
}

export function Awards({ page }: { page: number }) {
  return (
    <Sheet tone="sky" page={page} label="Official observations">
      <p className="display text-[13cqw]">Programs and awards</p>
      <ul className="mt-[4cqw] divide-y divide-ink/15 border-y border-ink/15">
        {endorsements.map((e) => (
          <li key={e.title} className="flex items-center gap-[3cqw] py-[2.3cqw]">
            <svg viewBox="0 0 20 20" className="w-[5cqw] shrink-0 text-cover" aria-hidden>
              <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1.6" />
              <path d="M10 5.5l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3z" fill="currentColor" />
            </svg>
            <span>
              <span className="block text-[3.15cqw] leading-tight font-semibold">{e.title}</span>
              <span className="text-[2.7cqw] text-ink/70">{e.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
