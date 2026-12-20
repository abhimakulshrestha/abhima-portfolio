import Sheet from "@/components/ui/Sheet";
import { journey } from "@/data/profile";

// Equirectangular projection over lng 71–81, lat 11–28.
const W = 300;
const H = 330;
const px = (lng: number) => ((lng - 71) / 10) * W;
const py = (lat: number) => H - ((lat - 11) / 17) * H;
const pts = journey.map((j) => ({ ...j, x: px(j.lng), y: py(j.lat) }));
const route = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

// Flight log: route map of every city on the way.
export default function Journey({ page }: { page: number }) {
  return (
    <Sheet page={page} label="Flight log">
      <p className="display text-[12cqw]">Jaipur to Bengaluru</p>

      <svg viewBox={`-30 -20 ${W + 60} ${H + 40}`} className="mt-[3cqw] w-full rounded-[2cqw] bg-white/55" role="img" aria-label="Route from Jaipur through Sehore, Hyderabad and Mumbai to Bengaluru">
        <g stroke="#17181c" strokeOpacity="0.08">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`v${i}`} x1={px(71 + i)} x2={px(71 + i)} y1={-20} y2={H + 20} />
          ))}
          {Array.from({ length: 18 }, (_, i) => (
            <line key={`h${i}`} y1={py(11 + i)} y2={py(11 + i)} x1={-30} x2={W + 30} />
          ))}
        </g>
        <path d={route} fill="none" stroke="#17181c" strokeOpacity="0.15" strokeWidth={2} strokeDasharray="4 5" />
        <path className="draw" pathLength={1} d={route} fill="none" stroke="#f0575c" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p) => (
          <g key={p.city}>
            <circle cx={p.x} cy={p.y} r={8} fill="#f1f2ec" stroke="#2a44b6" strokeWidth={3} />
            <text x={p.x + 13} y={p.y + 5} fontSize={15} fontWeight={700} fill="#17181c">
              {p.code}
            </text>
          </g>
        ))}
      </svg>

      <ol className="mt-[4cqw] grid grid-cols-2 gap-x-[5cqw] gap-y-[2cqw] text-[2.9cqw]">
        {journey.map((j) => (
          <li key={j.city} className="flex items-baseline gap-[2cqw] border-b border-dashed border-ink/20 pb-[1cqw]">
            <span className="font-mono text-[2.4cqw] text-ink-soft">{j.year}</span>
            <span>
              <span className="font-semibold">{j.city}</span> <span className="text-ink-soft">{j.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
