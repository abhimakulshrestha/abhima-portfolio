import Sheet from "@/components/ui/Sheet";
import { projects } from "@/data/profile";

// Airport departures board listing every project; each row opens the live app or the code.
export default function Departures({ page }: { page: number }) {
  return (
    <Sheet tone="night" page={page} label="Projects">
      <p className="display text-[15cqw] text-sun">Departures</p>
      <p className="mt-[1.5cqw] text-[3cqw] opacity-75">
        {projects.length} projects, newest first. Green ones are live: tap to board.
      </p>

      <div className="mt-[4cqw] grid grid-cols-[13cqw_1fr_auto] gap-x-[3cqw] border-b border-paper/20 pb-[1.5cqw] font-mono text-[2.3cqw] opacity-60">
        <span>Flight</span>
        <span>Destination</span>
        <span>Status</span>
      </div>
      <ul className="font-mono">
        {projects.map((p) => (
          <li key={p.name} className="border-b border-paper/10">
            <a
              href={p.live ?? p.repo}
              target="_blank"
              rel="noreferrer"
              className="grid grid-cols-[13cqw_1fr_auto] items-center gap-x-[3cqw] py-[1.9cqw] text-[2.9cqw] transition-colors hover:bg-paper/10"
            >
              <span className="text-sun">{p.code.split(" ")[0]}</span>
              <span className="truncate tracking-wide uppercase">{p.name}</span>
              <span className={`rounded-[0.8cqw] px-[1.6cqw] py-[0.3cqw] text-[2.3cqw] font-bold ${p.live ? "bg-mint text-ink" : "bg-paper/15"}`}>
                {p.live ? "Live" : "Code"}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
