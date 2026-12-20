import Sheet from "@/components/ui/Sheet";
import Stamp from "@/components/ui/Stamp";
import { certifications, type Certification } from "@/data/profile";

const total = certifications.reduce((n, c) => n + c.items.length, 0);

// One issuer as a visa-style sticker: coloured band, holographic strip, course list and a code line.
function Sticker({ cert, rotate, big = false }: { cert: Certification; rotate: number; big?: boolean }) {
  const code = `CRT<${cert.issuer.toUpperCase().replace(/[^A-Z]/g, "")}<<${(cert.issued ?? "").replace(" ", "").toUpperCase()}`.padEnd(34, "<").slice(0, 34);
  return (
    <article
      className="relative flex flex-col overflow-hidden rounded-[2cqw] bg-white text-ink shadow-[0_1.5cqw_4cqw_-2cqw_rgb(0_0_0/0.4)]"
      style={{ rotate: `${rotate}deg` }}
    >
      <span className="holo absolute inset-y-0 right-0 w-[2.4cqw] opacity-80" aria-hidden />
      <header className={`flex items-baseline justify-between gap-[2cqw] py-[2.4cqw] pr-[6cqw] pl-[4.5cqw] ${cert.tone}`}>
        <p className={`display leading-none ${big ? "text-[9cqw]" : "text-[6cqw]"}`}>{cert.issuer}</p>
        <p className="shrink-0 font-mono text-[2.3cqw]">{cert.issued}</p>
      </header>
      <ul className={`flex-1 pr-[6cqw] pl-[4.5cqw] ${big ? "space-y-[3.4cqw] py-[5cqw]" : "space-y-[1.4cqw] py-[2.8cqw]"}`}>
        {cert.items.map((item) => (
          <li key={item} className={`flex items-start gap-[2cqw] leading-tight ${big ? "text-[4cqw]" : "text-[3.1cqw]"}`}>
            <svg viewBox="0 0 16 16" className="mt-[0.4cqw] w-[3cqw] shrink-0 text-green" aria-hidden>
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-dashed border-ink/20 py-[1.4cqw] pr-[6cqw] pl-[4.5cqw] font-mono text-[2.2cqw] tracking-[0.08em] whitespace-nowrap opacity-60" aria-hidden>
        {code}
      </p>
    </article>
  );
}

// Left page: the headline count and the biggest issuer.
export function CertificationsLead({ page }: { page: number }) {
  const [lead] = certifications;
  return (
    <Sheet tone="sky" page={page} label="Clearances">
      <p className="display text-[15cqw] leading-[0.85]">Certified</p>
      <p className="mt-[2cqw] font-serif text-[5.2cqw] leading-tight">
        Verified courses in AI agents, LLM apps, data engineering and core computer science.
      </p>
      <div className="mt-auto">
        <Sticker cert={lead} rotate={-1.5} big />
      </div>
    </Sheet>
  );
}

// Right page: the remaining issuers.
export function CertificationsMore({ page }: { page: number }) {
  return (
    <Sheet page={page}>
      <div className="flex flex-col gap-[3.5cqw] pt-[1cqw]">
        {certifications.slice(1).map((c, i) => (
          <Sticker key={c.issuer} cert={c} rotate={[1.2, -0.8, 0.9][i % 3]} />
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between">
        <p>
          <span className="display block text-[20cqw] leading-[0.8]">{total}</span>
          <span className="font-serif text-[4.6cqw]">certificates, 2023 to 2026</span>
        </p>
        <Stamp ink="cover" shape="circle" rotate={-14} className="w-[26cqw]">
          <span className="display text-[4.4cqw]">Cleared</span>
          <span className="font-mono text-[2.2cqw]">2023–26</span>
        </Stamp>
      </div>
    </Sheet>
  );
}
