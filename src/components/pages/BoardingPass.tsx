import Sheet, { type Tone } from "@/components/ui/Sheet";
import { profile, type Project } from "@/data/profile";

// A project as a boarding pass from idea to production.
export default function BoardingPass({ project, page, tone }: { project: Project; page: number; tone: Tone }) {
  return (
    <Sheet tone={tone} page={page} label="Boarding pass">
      <div className="relative flex flex-1 flex-col rounded-[3cqw] bg-white text-ink shadow-[0_2cqw_5cqw_-2cqw_rgb(0_0_0/0.35)]">
        <div className="p-[5.5cqw]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[2.3cqw] text-ink-soft">From</p>
              <p className="display text-[11cqw]">Idea</p>
            </div>
            <svg viewBox="0 0 24 24" className="mt-[5cqw] w-[8cqw] text-coral" aria-hidden>
              <path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" />
            </svg>
            <div className="text-right">
              <p className="text-[2.3cqw] text-ink-soft">To</p>
              <p className="display text-[11cqw]">Prod</p>
            </div>
          </div>

          <dl className="mt-[3cqw] grid grid-cols-3 gap-[2cqw] text-[2.9cqw]">
            {[
              ["Flight", project.code],
              ["Passenger", `${profile.givenNames} K.`],
              ["Seat", "Builder"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[2.2cqw] text-ink-soft">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="display mt-[5cqw] text-[10cqw] text-cover">{project.name}</p>
          <p className="mt-[2cqw] text-[3.1cqw] leading-[1.45]">{project.blurb}</p>
          <ul className="mt-[3cqw] flex flex-wrap gap-[1.5cqw]">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-ink/20 px-[2cqw] py-[0.4cqw] text-[2.5cqw]">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Tear line between pass and stub */}
        <div className="mt-auto border-t-[0.5cqw] border-dashed border-ink/25" aria-hidden />

        <div className="flex items-end justify-between gap-[4cqw] p-[5.5cqw]">
          <div>
            <p className="display text-[14cqw] text-coral">{project.metric.value}</p>
            <p className="text-[2.8cqw] text-ink-soft">{project.metric.label}</p>
          </div>
          <div className="flex flex-col items-end gap-[2cqw]">
            <span className="barcode h-[9cqw] w-[30cqw] text-ink" aria-hidden />
            {project.href && (
              <a href={project.href} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-[3cqw] py-[1.2cqw] text-[2.7cqw] font-semibold text-white hover:bg-cover">
                View code
              </a>
            )}
          </div>
        </div>
      </div>
    </Sheet>
  );
}
