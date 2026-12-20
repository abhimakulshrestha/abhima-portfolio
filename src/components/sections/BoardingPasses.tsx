import Page from "@/components/ui/Page";
import { projects } from "@/data/profile";

export default function BoardingPasses() {
  return (
    <Page id="projects" page={5} title="Boarding passes" intro="Projects I took from an idea all the way to people using them.">
      <ul className="space-y-8">
        {projects.map((p) => (
          <li
            key={p.name}
            className="grid overflow-hidden rounded-xl bg-white/80 shadow-[0_14px_40px_-18px_rgb(20_35_63/0.5)] md:grid-cols-[1fr_auto_220px]"
          >
            <div className="p-7 md:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-paper-edge pb-4">
                <h3 className="font-serif text-4xl leading-none">{p.name}</h3>
                <span className="font-mono text-sm text-ink-soft">{p.code}-26</span>
              </div>

              <div className="mt-5 flex items-center gap-4 font-serif text-2xl">
                <span>Idea</span>
                <span className="relative h-px flex-1 bg-ink/30" aria-hidden>
                  <PlaneIcon />
                </span>
                <span>Production</span>
              </div>

              <p className="mt-5 max-w-prose leading-relaxed text-ink-soft">{p.blurb}</p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-paper-edge px-3 py-1 text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tear line between pass and stub */}
            <div className="perforation hidden w-[10px] md:block" aria-hidden />
            <div className="h-[10px] bg-[radial-gradient(circle,var(--color-paper)_5px,transparent_5.5px)] bg-[length:18px_100%] md:hidden" aria-hidden />

            <div className="flex flex-col justify-between gap-6 bg-cover p-7 text-paper">
              <div>
                <p className="font-serif text-6xl leading-none text-foil">{p.metric.value}</p>
                <p className="mt-2 text-sm text-paper/75">{p.metric.label}</p>
              </div>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full border border-foil/50 px-4 py-2 text-center text-sm text-foil-soft transition-colors hover:bg-foil hover:text-cover"
                >
                  View code on GitHub
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="absolute top-1/2 left-1/2 size-6 -translate-1/2 bg-white/0 text-stamp-red" aria-hidden>
      <path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" />
    </svg>
  );
}
