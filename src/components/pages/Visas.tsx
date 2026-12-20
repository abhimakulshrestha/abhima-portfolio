import Mrz from "@/components/ui/Mrz";
import Sheet from "@/components/ui/Sheet";
import Stamp, { inkText } from "@/components/ui/Stamp";
import { visas, type Ink, type Visa } from "@/data/profile";
import { visaMrz } from "@/lib/mrz";

const inkBg: Record<Ink, string> = {
  coral: "bg-coral",
  cover: "bg-cover",
  green: "bg-green",
  violet: "bg-violet",
};

const cities = new Set(visas.map((v) => v.city).filter((c) => c !== "Remote")).size;

// Coral opener for the experience section.
export function VisasIntro({ page }: { page: number }) {
  return (
    <Sheet tone="coral" page={page} label="Experience">
      <p className="display text-[64cqw] leading-[0.8]">{visas.length}</p>
      <p className="font-serif text-[7cqw] leading-tight">
        work visas, {cities} cities
        <br />
        and one remote stint.
      </p>
      <div className="mt-auto rounded-[2.5cqw] bg-night p-[5cqw] text-paper" style={{ rotate: "2deg" }}>
        <p className="display text-[10cqw] text-coral">The work</p>
        <p className="mt-[2cqw] text-[3.1cqw] opacity-80">Every role is a visa: where I worked, how long, and what I shipped there. Turn the page.</p>
      </div>
    </Sheet>
  );
}

// A full-page work visa.
export function VisaPage({ visa, page, no }: { visa: Visa; page: number; no: number }) {
  return (
    <Sheet page={page} className="!p-0 !pb-[9cqw]">
      <div className={`relative px-[7cqw] pt-[6cqw] pb-[5cqw] text-white ${inkBg[visa.ink]}`}>
        <span className="holo absolute inset-y-0 right-0 w-[3cqw] opacity-80" aria-hidden />
        <div className="flex items-baseline justify-between font-mono text-[2.4cqw] opacity-80">
          <span>Work visa</span>
          <span className="mr-[3cqw]">No. V-0{no}</span>
        </div>
        <p className="display mt-[2cqw] text-[11cqw]">{visa.company}</p>
        <p className="font-serif text-[5cqw] italic">{visa.role}</p>
        {visa.promotedFrom && <p className="text-[2.7cqw] opacity-80">{visa.promotedFrom}</p>}
      </div>

      <Stamp ink={visa.stampInk ?? visa.ink} rotate={-12} className="absolute top-[30cqw] right-[8cqw] bg-paper/0">
        <span className="display text-[5cqw]">{visa.city}</span>
        <span className="font-mono text-[2.4cqw]">{visa.from}</span>
      </Stamp>

      <div className="flex flex-1 flex-col px-[7cqw] pt-[5cqw]">
        <dl className="grid grid-cols-3 gap-[3cqw] border-b border-dashed border-ink/25 pb-[3cqw]">
          {[
            ["Valid from", visa.from],
            ["Until", visa.to],
            ["Entries", "Multiple"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[2.3cqw] text-ink-soft">{k}</dt>
              <dd className="text-[3.3cqw] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-[3.5cqw] space-y-[2.2cqw] text-[3.15cqw] leading-[1.45]">
          {visa.points.map((p) => (
            <li key={p} className="flex gap-[2.5cqw]">
              <span className={`mt-[1.6cqw] size-[1.4cqw] shrink-0 rounded-full ${inkBg[visa.ink]}`} aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <Mrz lines={visaMrz(visa.company, visa.city, visa.from)} className="-mx-[7cqw] mt-auto px-[5cqw]" />
      </div>
    </Sheet>
  );
}

// Two shorter visas sharing one page.
export function VisaPair({ pair, page }: { pair: Visa[]; page: number }) {
  return (
    <Sheet page={page} label="Earlier visas">
      <div className="flex flex-1 flex-col gap-[5cqw]">
        {pair.map((v, i) => (
          <article key={v.company} className="relative flex-1 rounded-[2cqw] border border-ink/15 bg-white/60 p-[5cqw]">
            <span className={`absolute inset-y-[4cqw] left-0 w-[1.2cqw] rounded-r ${inkBg[v.ink]}`} aria-hidden />
            <p className="font-mono text-[2.3cqw] text-ink-soft">
              {v.from} – {v.to}
            </p>
            <p className={`display mt-[1cqw] pr-[22cqw] text-[8cqw] ${inkText[v.ink]}`}>{v.company}</p>
            <p className="font-serif text-[4.4cqw] italic">{v.role}</p>
            <ul className="mt-[2cqw] space-y-[1.5cqw] text-[3cqw] leading-[1.45]">
              {v.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Stamp ink={v.stampInk ?? v.ink} rotate={i ? 9 : -10} index={i} className="absolute top-[4cqw] right-[5cqw]">
              <span className="display text-[4.6cqw]">{v.city}</span>
              <span className="font-mono text-[2.2cqw]">{v.from}</span>
            </Stamp>
          </article>
        ))}
      </div>
    </Sheet>
  );
}
