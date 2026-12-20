import Sheet from "@/components/ui/Sheet";
import { certifications } from "@/data/profile";

// Certifications as visa stickers grouped by issuer.
export default function Certifications({ page }: { page: number }) {
  return (
    <Sheet page={page} label="Clearances">
      <p className="display text-[13cqw]">Certifications</p>
      <ul className="mt-[4cqw] flex flex-1 flex-col gap-[3cqw]">
        {certifications.map((c, i) => (
          <li
            key={c.issuer}
            className="relative overflow-hidden rounded-[2cqw] border border-ink/15 bg-white/70 py-[3cqw] pr-[4cqw] pl-[6cqw]"
            style={{ rotate: `${[-0.6, 0.5, -0.4, 0.7][i % 4]}deg` }}
          >
            <span className={`absolute inset-y-0 left-0 w-[2.2cqw] ${c.tone}`} aria-hidden />
            <div className="flex items-baseline justify-between">
              <p className="display text-[6cqw]">{c.issuer}</p>
              <span className="font-mono text-[2.3cqw] text-ink-soft">
                {c.items.length > 1 ? `${c.items.length} certificates, ` : ""}
                {c.year}
              </span>
            </div>
            <p className="mt-[1cqw] text-[2.9cqw] leading-[1.45]">{c.items.join(" / ")}</p>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
