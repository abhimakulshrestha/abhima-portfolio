import Sheet from "@/components/ui/Sheet";
import Stamp from "@/components/ui/Stamp";
import type { StampGroup } from "@/data/profile";

const layout = [
  { rotate: -5, className: "self-start w-[78cqw]" },
  { rotate: 6, className: "self-end w-[70cqw]" },
  { rotate: -3, className: "self-center w-[66cqw]" },
];

// A page of entry stamps: one stamp per skill group.
export default function Skills({ groups, page, title }: { groups: StampGroup[]; page: number; title?: string }) {
  return (
    <Sheet page={page} label="Entry stamps">
      {title && <p className="display mb-[4cqw] text-[12cqw]">{title}</p>}
      <div className="flex flex-1 flex-col justify-around gap-[4cqw]">
        {groups.map((g, i) => (
          <Stamp key={g.title} ink={g.ink} shape={g.shape} rotate={layout[i].rotate} index={i} className={`${layout[i].className} ${g.shape === "circle" ? "w-[52cqw]!" : ""}`}>
            <span className="display text-[6.2cqw]">{g.title}</span>
            <span className="my-[1.4cqw] h-[0.35cqw] w-3/4 bg-current opacity-60" aria-hidden />
            <span className="text-[2.85cqw] leading-[1.4] font-semibold">{g.items.join(" / ")}</span>
          </Stamp>
        ))}
      </div>
    </Sheet>
  );
}
