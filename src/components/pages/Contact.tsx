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
    </Sheet>
  );
}
