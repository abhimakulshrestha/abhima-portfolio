"use client";

import { motion, useReducedMotion } from "motion/react";
import Page from "@/components/ui/Page";
import { journey } from "@/data/profile";

// Simple equirectangular projection over the box lng 70–82, lat 10–29.
const W = 480;
const H = 560;
const LNG = [70, 82] as const;
const LAT = [10, 29] as const;
const px = (lng: number) => ((lng - LNG[0]) / (LNG[1] - LNG[0])) * W;
const py = (lat: number) => H - ((lat - LAT[0]) / (LAT[1] - LAT[0])) * H;

const points = journey.map((j) => ({ ...j, x: px(j.lng), y: py(j.lat) }));
const route = points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

export default function Journey() {
  const reduce = useReducedMotion();

  return (
    <Page id="journey" page={4} title="Journey" intro="From school in Jaipur to shipping GenAI in Bengaluru.">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <svg viewBox={`-20 -20 ${W + 40} ${H + 40}`} className="w-full rounded-md bg-white/50" role="img" aria-label="Route map of the cities on my journey">
          <g stroke="#1c2330" strokeOpacity="0.08">
            {Array.from({ length: LNG[1] - LNG[0] + 1 }, (_, i) => (
              <line key={`v${i}`} x1={px(LNG[0] + i)} x2={px(LNG[0] + i)} y1={0} y2={H} />
            ))}
            {Array.from({ length: LAT[1] - LAT[0] + 1 }, (_, i) => (
              <line key={`h${i}`} y1={py(LAT[0] + i)} y2={py(LAT[0] + i)} x1={0} x2={W} />
            ))}
          </g>
          <text x={18} y={H - 70} className="fill-ink-soft/50 font-serif text-[22px] italic">
            Arabian Sea
          </text>

          <motion.path
            d={route}
            fill="none"
            stroke="#b3261e"
            strokeWidth={2.5}
            strokeDasharray="1 0"
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />

          {points.map((p, i) => (
            <motion.g
              key={p.city}
              initial={reduce ? false : { opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: reduce ? 0 : (i / (points.length - 1)) * 2.2, duration: 0.35 }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
            >
              <circle cx={p.x} cy={p.y} r={9} fill="#e6eee4" stroke="#14233f" strokeWidth={2.5} />
              <circle cx={p.x} cy={p.y} r={3.5} fill="#14233f" />
              <text x={p.x + 16} y={p.y + 6} className="fill-ink font-serif text-[22px]">
                {p.city}
              </text>
            </motion.g>
          ))}
        </svg>

        <ol className="relative space-y-7 border-l border-dashed border-stamp-red/50 pl-8">
          {journey.map((j) => (
            <li key={j.city} className="relative">
              <span className="absolute top-1.5 -left-[37px] size-3 rounded-full border-2 border-cover bg-paper" aria-hidden />
              <p className="text-sm text-ink-soft">{j.year}</p>
              <p className="font-serif text-3xl leading-tight">{j.city}</p>
              <p className="text-ink-soft">{j.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </Page>
  );
}
