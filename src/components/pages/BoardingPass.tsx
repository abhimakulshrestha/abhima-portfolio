import type { CSSProperties } from "react";
import Sheet, { type Tone } from "@/components/ui/Sheet";
import type { Project } from "@/data/profile";

// Live app and source buttons shared by passes and tickets.
export function ProjectLinks({ project }: { project: Project }) {
  const pad = "px-[2.6cqw] py-[0.9cqw] text-[2.5cqw]";
  return (
    <div className="flex shrink-0 gap-[1.5cqw]">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className={`rounded-full bg-coral font-semibold text-ink hover:bg-ink hover:text-white ${pad}`}>
          Open live app
        </a>
      )}
      <a href={project.repo} target="_blank" rel="noreferrer" className={`rounded-full border border-ink/30 font-semibold hover:bg-ink hover:text-white ${pad}`}>
        Code
      </a>
    </div>
  );
}

// Half-page boarding pass: flight details, the project, then a torn-off stub with the result.
function PassCard({ project, rotate }: { project: Project; rotate: number }) {
  return (
    <article
      className="flex flex-1 flex-col rounded-[2.5cqw] bg-white text-ink shadow-[0_1.5cqw_4cqw_-2cqw_rgb(0_0_0/0.4)]"
      style={{ rotate: `${rotate}deg` }}
    >
      <div className="flex flex-1 flex-col px-[5cqw] pt-[3.4cqw]">
        <div className="flex items-center gap-[2cqw] font-mono text-[2.3cqw] text-ink-soft">
          <span>{project.code}</span>
          <span className="flex flex-1 items-center gap-[1.5cqw]">
            <span>Idea</span>
            <span className="h-px flex-1 border-t border-dashed border-ink/30" aria-hidden />
            <svg viewBox="0 0 24 24" className="w-[3.6cqw] text-coral" aria-hidden>
              <path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" />
            </svg>
            <span className="h-px flex-1 border-t border-dashed border-ink/30" aria-hidden />
            <span>{project.live ? "Live" : "Prod"}</span>
          </span>
          <span>{project.date}</span>
        </div>

        <p className="mt-[1.6cqw] flex items-baseline justify-between gap-[2cqw]">
          <span className="display text-[8cqw] text-cover">{project.name}</span>
          <span className="shrink-0 font-mono text-[2.3cqw] text-ink-soft">{project.kind}</span>
        </p>
        <p className="mt-[1cqw] text-[2.8cqw] leading-[1.4]">{project.blurb}</p>
        <ul className="mt-[2cqw] flex flex-wrap gap-[1.2cqw]">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-ink/20 px-[1.8cqw] py-[0.3cqw] text-[2.3cqw]">
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Tear line with punched notches between pass and stub */}
      <div className="relative mt-[2.5cqw] border-t-[0.5cqw] border-dashed border-ink/25" aria-hidden>
        <span className="absolute -top-[2cqw] -left-[2cqw] size-[3.6cqw] rounded-full bg-(--notch)" />
        <span className="absolute -top-[2cqw] -right-[2cqw] size-[3.6cqw] rounded-full bg-(--notch)" />
      </div>

      <div className="flex items-center justify-between gap-[3cqw] px-[5cqw] py-[2.4cqw]">
        <div className="flex items-baseline gap-[2cqw]">
          <span className="display text-[8cqw] text-coral">{project.metric.value}</span>
          <span className="max-w-[20cqw] text-[2.4cqw] leading-tight text-ink-soft">{project.metric.label}</span>
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

// A page holding two boarding passes. Notches take the page colour so they read as holes.
export default function PassPage({ projects, page, tone }: { projects: Project[]; page: number; tone: Tone }) {
  return (
    <Sheet tone={tone} page={page} label="Boarding passes">
      <div className="flex flex-1 flex-col gap-[4cqw]" style={{ "--notch": `var(--color-${tone})` } as CSSProperties}>
        {projects.map((p, i) => (
          <PassCard key={p.name} project={p} rotate={i ? 0.7 : -0.8} />
        ))}
      </div>
    </Sheet>
  );
}
