import Page from "@/components/ui/Page";
import { ink } from "@/components/ui/ink";
import { visas } from "@/data/profile";

const tilt = ["-rotate-[0.6deg]", "rotate-[0.5deg]", "-rotate-[0.3deg]", "rotate-[0.7deg]"];

export default function Visas() {
  return (
    <Page id="visas" page={2} title="Visas" intro="Every place I've been allowed to work, newest first.">
      <ol className="grid gap-8 md:grid-cols-2">
        {visas.map((v, i) => (
          <li
            key={v.company}
            className={`relative overflow-hidden rounded-md border border-paper-edge bg-white/70 shadow-[0_2px_0_rgb(0_0_0/0.04),0_10px_30px_-12px_rgb(20_35_63/0.35)] ${tilt[i % tilt.length]}`}
          >
            {/* Holographic security strip */}
            <span
              className="absolute inset-y-0 left-0 w-2 bg-[conic-gradient(from_90deg,#c8a24a,#8fc1b5,#b49ad6,#e3cb8a,#c8a24a)] opacity-80"
              aria-hidden
            />
            <div className="py-6 pr-6 pl-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-3xl leading-tight">{v.company}</h3>
                  <p className="font-medium">{v.role}</p>
                  {v.promotedFrom && <p className="text-sm text-ink-soft">Promoted from {v.promotedFrom}</p>}
                </div>
                <div
                  className={`rotate-[-8deg] rounded-sm border-2 px-2 py-1 text-center text-xs leading-tight font-semibold opacity-80 ${ink[v.ink]}`}
                >
                  {v.city}
                  <br />
                  <span className="font-normal">{v.from}</span>
                </div>
              </div>

              <p className="mt-3 text-sm text-ink-soft">
                Valid from {v.from} until {v.to}
              </p>

              <ul className="mt-4 space-y-2 text-[0.94rem] leading-relaxed">
                {v.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className={`mt-2.5 size-1.5 shrink-0 rounded-full border bg-current ${ink[v.ink]}`} aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Page>
  );
}
