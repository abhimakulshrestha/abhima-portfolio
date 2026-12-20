import Sheet, { type Tone } from "@/components/ui/Sheet";
import type { Project } from "@/data/profile";
import { ProjectLinks } from "./BoardingPass";

// Smaller projects as admit-one tickets, three to a page.
export default function Tickets({ projects, page, tone = "paper" }: { projects: Project[]; page: number; tone?: Tone }) {
  return (
    <Sheet tone={tone} page={page} label="More flights">
      <ul className="flex flex-1 flex-col gap-[3cqw]">
        {projects.map((p, i) => (
          <li
            key={p.name}
            className="flex overflow-hidden rounded-[2.5cqw] bg-white text-ink shadow-[0_1.5cqw_4cqw_-2cqw_rgb(0_0_0/0.35)]"
            style={{ rotate: `${[-0.8, 0.6, -0.4][i % 3]}deg` }}
          >
            {/* Stub */}
            <div className="flex w-[12cqw] shrink-0 flex-col items-center justify-center gap-[1cqw] border-r-[0.5cqw] border-dashed border-ink/25 bg-ink text-white">
              <span className="display text-[3.6cqw] [writing-mode:vertical-rl] rotate-180">Admit one</span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between px-[4cqw] py-[3.2cqw]">
              <div>
                <div className="flex items-baseline justify-between gap-[2cqw] font-mono text-[2.3cqw] text-ink-soft">
                  <span>{p.code}</span>
                  <span>
                    {p.date}, {p.kind}
                  </span>
                </div>
                <p className="display mt-[0.8cqw] text-[6.6cqw] text-cover">{p.name}</p>
                <p className="mt-[0.8cqw] text-[2.75cqw] leading-[1.38]">{p.blurb}</p>
              </div>
              <div className="mt-[1.8cqw] flex items-center justify-between gap-[2cqw]">
                <span className="truncate text-[2.4cqw] text-ink-soft">{p.stack.join(" / ")}</span>
                <ProjectLinks project={p} size="sm" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
