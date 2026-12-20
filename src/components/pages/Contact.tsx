import Sheet from "@/components/ui/Sheet";
import { profile } from "@/data/profile";

const links = [
  { label: "Email", value: profile.links.email, href: `mailto:${profile.links.email}` },
  { label: "LinkedIn", value: "in/abhimakulshrestha", href: profile.links.linkedin },
  { label: "GitHub", value: "abhimakulshrestha", href: profile.links.github },
];

// Last page: where to reach me.
export default function Contact({ page }: { page: number }) {
  return (
    <Sheet tone="night" page={page} label="Departures">
      <p className="display text-[17cqw] text-coral">
        Next stop:
        <br />
        your team?
      </p>
      <p className="mt-[4cqw] max-w-[70cqw] text-[3.3cqw] opacity-80">
        Open to GenAI, ML and data science roles. Send a message and I&apos;ll reply within a couple of days.
      </p>

      <ul className="mt-[6cqw] space-y-[2.5cqw]">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center justify-between rounded-[2cqw] border border-paper/25 px-[4cqw] py-[2.4cqw] transition-colors hover:border-sun hover:bg-sun hover:text-ink"
            >
              <span className="display text-[5.5cqw]">{l.label}</span>
              <span className="font-mono text-[2.5cqw] opacity-80">{l.value}</span>
            </a>
          </li>
        ))}
      </ul>

      {/* Resume as a luggage tag: punched hole, string, perforated stub. */}
      <a
        href={profile.links.resume}
        download
        aria-label="Download resume (PDF)"
        className="group relative mt-auto ml-[6cqw] flex rotate-[-2deg] text-ink transition-transform duration-300 hover:rotate-0 hover:-translate-y-[1cqw]"
      >
        <svg viewBox="0 0 40 30" className="absolute top-1/2 -left-[7cqw] w-[9cqw] -translate-y-1/2 text-sun" aria-hidden>
          <path d="M0 4 C14 4 18 26 40 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="relative flex flex-1 items-center gap-[4cqw] bg-paper py-[3.4cqw] pr-[4cqw] pl-[7cqw] [clip-path:polygon(5cqw_0,100%_0,100%_100%,5cqw_100%,0_50%)]">
          <span className="absolute top-1/2 left-[3.2cqw] size-[2.6cqw] -translate-y-1/2 rounded-full bg-night ring-[0.6cqw] ring-sun" aria-hidden />
          <span className="flex-1">
            <span className="block font-mono text-[2.3cqw] text-ink-soft">Carry-on tag AK-2026</span>
            <span className="display block text-[8cqw] leading-none">Resume</span>
            <span className="font-serif text-[3.4cqw] text-cover italic">Take a copy with you</span>
          </span>
          <span className="flex flex-col items-center gap-[1cqw] border-l-[0.5cqw] border-dashed border-ink/25 pl-[4cqw]">
            <span className="grid size-[10cqw] place-items-center rounded-full bg-coral text-white transition-colors group-hover:bg-cover">
              <svg viewBox="0 0 24 24" className="w-[5cqw] transition-transform group-hover:translate-y-[0.4cqw]" aria-hidden>
                <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-mono text-[2.2cqw] text-ink-soft">PDF</span>
          </span>
        </span>
      </a>
    </Sheet>
  );
}
