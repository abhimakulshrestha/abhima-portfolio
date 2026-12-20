import type { CSSProperties } from "react";
import Sheet from "@/components/ui/Sheet";
import { journey } from "@/data/profile";

// Equirectangular projection over lng 71–81, lat 11–28.
const W = 300;
const H = 330;
const px = (lng: number) => ((lng - 71) / 10) * W;
const py = (lat: number) => H - ((lat - 11) / 17) * H;
const pts = journey.map((j) => ({ ...j, x: px(j.lng), y: py(j.lat) }));
const route = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

// Where each city sits along the route (0 to 1), so its pin lights up as the car arrives.
const legs = pts.map((p, i) => (i ? Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) : 0));
const total = legs.reduce((a, b) => a + b, 0);
const at = legs.map((_, i) => legs.slice(0, i + 1).reduce((a, b) => a + b, 0) / total);
const last = pts[pts.length - 1];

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
        {/* Arrival pulse at the last stop */}
        <circle className="arrive" cx={last.x} cy={last.y} r={8} fill="none" stroke="var(--color-coral)" strokeWidth={3} />
        {pts.map((p, i) => (
          <g key={p.city}>
            <circle
              className="pin"
              cx={p.x}
              cy={p.y}
              r={8}
              fill="#f1f2ec"
              stroke="#2a44b6"
              strokeWidth={3}
              style={{ "--at": at[i] } as CSSProperties}
            />
            <text x={p.x + 13} y={p.y + 5} fontSize={15} fontWeight={700} fill="#17181c">
              {p.code}
            </text>
          </g>
        ))}
        {/* A small car drives the route, turning to follow each leg. */}
        <g className="car" style={{ offsetPath: `path("${route}")` }}>
          <g transform="scale(1.4) translate(-14 -8)">
            <rect x="4" y="-1" width="6" height="3" rx="1" fill="var(--color-ink)" />
            <rect x="18" y="-1" width="6" height="3" rx="1" fill="var(--color-ink)" />
            <rect x="4" y="14" width="6" height="3" rx="1" fill="var(--color-ink)" />
            <rect x="18" y="14" width="6" height="3" rx="1" fill="var(--color-ink)" />
            <rect x="0" y="1" width="28" height="14" rx="5" fill="var(--color-cover)" />
            <rect x="17" y="3" width="5" height="10" rx="1.5" fill="var(--color-sky)" />
            <rect x="5" y="3.5" width="3.5" height="9" rx="1.2" fill="var(--color-sky)" />
            <rect x="10" y="3" width="6" height="10" rx="1" fill="var(--color-cover-deep)" />
            <circle cx="27" cy="4" r="1.3" fill="var(--color-sun)" />
            <circle cx="27" cy="12" r="1.3" fill="var(--color-sun)" />
          </g>
        </g>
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
