import Page from "@/components/ui/Page";
import { education, endorsements } from "@/data/profile";

export default function Endorsements() {
  return (
    <Page id="endorsements" page={6} title="Endorsements" intro="Where I studied, and the programs and awards I picked up on the way.">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h3 className="mb-5 font-serif text-3xl">Education</h3>
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.school} className="rounded-md border border-paper-edge bg-white/60 p-6">
                <p className="text-sm text-ink-soft">{e.years}</p>
                <p className="mt-1 font-serif text-2xl leading-tight">{e.school}</p>
                <p className="mt-1">{e.detail}</p>
                <p className="mt-3 inline-block rounded-sm border-2 border-stamp-green px-2 py-0.5 text-sm font-semibold text-stamp-green">
                  {e.score}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-serif text-3xl">Programs and awards</h3>
          {/* Ruled like the official-observations page of a passport */}
          <ul className="divide-y divide-dashed divide-ink/20 border-y border-dashed border-ink/20">
            {endorsements.map((e) => (
              <li key={e.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                <p className="font-medium sm:w-1/2">{e.title}</p>
                <p className="text-ink-soft sm:w-1/2">{e.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Page>
  );
}
