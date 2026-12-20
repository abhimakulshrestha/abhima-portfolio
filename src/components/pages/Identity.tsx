import Image from "next/image";
import Mrz from "@/components/ui/Mrz";
import Sheet from "@/components/ui/Sheet";
import { profile } from "@/data/profile";
import { passportMrz } from "@/lib/mrz";

// Left page of the first spread: name-tag sticker and who I am.
export function Hello({ page }: { page: number }) {
  return (
    <Sheet page={page} label="Bearer">
      {/* A rubber stamp drops in, presses the name tag onto the page and lifts away. */}
      <div className="relative mb-[6cqw] w-[62cqw] self-end" style={{ rotate: "-4deg" }}>
        <div className="hello-tag overflow-hidden rounded-[2.5cqw] bg-coral text-center shadow-[0_1.5cqw_3cqw_-1cqw_rgb(0_0_0/0.35)]">
          <p className="display pt-[3cqw] text-[9cqw] text-white">Hello</p>
          <p className="pb-[2cqw] text-[2.8cqw] font-semibold text-white">my name is</p>
          <p className="mx-[2.5cqw] mb-[3cqw] rounded-[1.2cqw] bg-white py-[2.5cqw] font-serif text-[9cqw] leading-none text-cover italic">
            {profile.givenNames}
          </p>
        </div>
        <svg viewBox="0 0 200 150" className="hello-stamper pointer-events-none absolute bottom-[-4%] left-[-6%] w-[112%]" aria-hidden>
          {/* Round knob with a highlight */}
          <circle cx="100" cy="20" r="17" fill="var(--color-coral)" />
          <circle cx="94" cy="14" r="5" fill="#fff" fillOpacity="0.45" />
          {/* Turned neck with brass rings */}
          <path d="M92 35h16l-3 33h-10z" fill="var(--color-cover)" />
          <rect x="88" y="40" width="24" height="5" rx="2.5" fill="var(--color-sun)" />
          <rect x="86" y="62" width="28" height="6" rx="3" fill="var(--color-sun)" />
          {/* Wooden block: top face, front face and grain */}
          <path d="M44 68h112l12 14H32z" fill="var(--color-cover-deep)" />
          <rect x="32" y="82" width="136" height="30" rx="4" fill="var(--color-cover)" />
          <path d="M42 92h40M96 98h60M50 104h30" stroke="#fff" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
          <text x="100" y="101" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="2" fill="var(--color-sun)">
            ARRIVED
          </text>
          {/* Rubber die, wet with coral ink */}
          <rect x="36" y="112" width="128" height="8" fill="var(--color-ink)" />
          <rect x="34" y="120" width="132" height="10" rx="2" fill="var(--color-coral)" />
        </svg>
      </div>

      <div className="space-y-[2.6cqw] text-[3.35cqw] leading-[1.5]">
        {profile.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-auto">
        <p className="font-serif text-[8cqw] leading-none text-cover italic">{profile.givenNames} K.</p>
        <p className="mt-[1cqw] border-t border-ink/30 pt-[1.4cqw] text-[2.4cqw] text-ink-soft">Signature of bearer</p>
      </div>
    </Sheet>
  );
}

const fields = [
  ["Nationality", profile.nationality],
  ["Based in", profile.base],
  ["Profession", profile.profession],
  ["Speciality", profile.speciality],
] as const;

// Right page of the first spread: the photo data page.
export function DataPage({ page }: { page: number }) {
  return (
    <Sheet page={page} label="Identity">
      <div className="absolute top-[7cqw] right-[7cqw] flex gap-[3cqw] font-mono text-[2.4cqw] text-ink-soft">
        <span>Type P</span>
        <span>IND</span>
        <span>{profile.passportNo}</span>
      </div>

      <div className="flex gap-[5cqw]">
        <div className="relative aspect-[4/5] w-[40cqw] shrink-0">
          <div className="relative size-full overflow-hidden rounded-[1.5cqw] bg-white">
            <Image src={profile.photo} alt={`${profile.givenNames} ${profile.surname}`} fill sizes="200px" className="object-cover" priority />
          </div>
          {/* Red corner brackets around the photo */}
          <span className="absolute -bottom-[2cqw] -left-[2cqw] h-[14cqw] w-[2cqw] border-b-[0.8cqw] border-l-[0.8cqw] border-coral" aria-hidden />
          <span className="absolute -right-[2cqw] -bottom-[2cqw] h-[0.8cqw] w-[22cqw] bg-coral" aria-hidden />
        </div>

        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <p className="text-[2.4cqw] text-ink-soft">Surname / Given names</p>
            <p className="display mt-[1cqw] text-[8.6cqw] text-cover">
              {profile.givenNames}
              <br />
              {profile.surname}
            </p>
          </div>
          {/* Ghost image: a small duotone halftone copy of the photo */}
          <div className="relative aspect-[4/5] w-[15cqw] self-end overflow-hidden rounded-[1cqw] bg-cover">
            <Image src={profile.photo} alt="" fill sizes="80px" className="object-cover mix-blend-screen grayscale" />
            <span className="absolute inset-0 bg-[radial-gradient(circle,transparent_0.5px,var(--color-paper)_1.2px)] bg-[length:3px_3px] opacity-60" />
          </div>
        </div>
      </div>

      <dl className="mt-[7cqw] grid grid-cols-2 gap-x-[5cqw] gap-y-[3cqw]">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[2.4cqw] text-ink-soft">{label}</dt>
            <dd className="text-[3.4cqw] leading-tight font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <Mrz lines={passportMrz(profile.surname, profile.givenNames, profile.passportNo)} className="-mx-[7cqw] mt-auto bg-white/55 px-[5cqw] py-[2.5cqw]" />
    </Sheet>
  );
}
