import { profile } from "@/data/profile";
import { mrzLines } from "@/lib/mrz";

const fields = [
  ["Surname", profile.surname],
  ["Given names", profile.givenNames],
  ["Nationality", profile.nationality],
  ["Occupation", profile.role],
  ["Based in", profile.base],
  ["Date of issue", profile.issued],
  ["Authority", profile.authority],
] as const;

export default function DataPage() {
  const [l1, l2] = mrzLines(profile.surname, profile.givenNames, profile.passportNo);

  return (
    <div className="paper absolute inset-0 flex flex-col overflow-hidden rounded-r-xl rounded-l-sm text-ink shadow-[8px_12px_40px_rgb(0_0_0/0.45)]">
      <div className="flex items-baseline justify-between border-b border-paper-edge px-6 pt-6 pb-3">
        <h1 className="font-serif text-xl">Developer Passport</h1>
        <span className="text-xs text-ink-soft">No. {profile.passportNo}</span>
      </div>

      <div className="flex flex-1 gap-5 px-6 py-5">
        <div className="relative flex aspect-[3/4] w-[34%] shrink-0 items-center justify-center self-start overflow-hidden rounded-sm border border-paper-edge bg-gradient-to-b from-[#d4e0d2] to-[#c4d4c3]">
          <span className="font-serif text-5xl text-cover">AK</span>
          <span
            className="absolute -right-3 -bottom-3 size-14 rounded-full border-2 border-stamp-blue/50"
            aria-hidden
          />
        </div>

        <dl className="grid flex-1 content-start gap-y-2.5 text-[0.8rem]">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[0.68rem] text-ink-soft">{label}</dt>
              <dd className="font-medium leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="bg-white/45 px-4 py-3 font-mono text-[2.25vw] leading-relaxed whitespace-nowrap text-ink/80 min-[460px]:text-[0.62rem]" aria-label="Machine readable zone">
        <p>{l1}</p>
        <p>{l2}</p>
      </div>
    </div>
  );
}
