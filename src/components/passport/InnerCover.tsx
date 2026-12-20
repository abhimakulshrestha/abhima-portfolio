import { profile } from "@/data/profile";

// Back face of the cover, seen once the passport is open.
export default function InnerCover() {
  return (
    <div className="paper absolute inset-0 flex flex-col justify-between rounded-l-xl rounded-r-sm p-8 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div className="space-y-4 text-sm leading-relaxed text-ink-soft">
        <p>
          This passport certifies that its holder writes production code and ships models that are used by real people.
        </p>
        <p>All recruiters, teams and collaborators are requested to let the bearer pass freely and to afford every assistance.</p>
      </div>
      <div>
        <p className="font-serif text-4xl italic text-stamp-blue">{profile.givenNames} K.</p>
        <p className="mt-1 border-t border-ink/30 pt-2 text-xs text-ink-soft">Signature of bearer</p>
      </div>
    </div>
  );
}
