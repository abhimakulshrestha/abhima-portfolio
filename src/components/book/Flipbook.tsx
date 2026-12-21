"use client";

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// Section tabs use theme colours so each tab matches the pages it opens.
const toneClass = {
  paper: "bg-paper text-ink",
  coral: "bg-coral text-ink",
  sun: "bg-sun text-ink",
  violet: "bg-violet text-white",
  cover: "bg-cover text-white",
  mint: "bg-mint text-ink",
  green: "bg-green text-white",
  sky: "bg-sky text-ink",
  night: "bg-night text-paper",
} as const;

export type Section = { label: string; face: number; tone: keyof typeof toneClass };

const WIDE = "(min-width: 900px)";
const TURN_MS = 900;
const STAGGER_MS = 70;

function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(WIDE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

/**
 * A passport you flip through. `faces` are the page sides in reading order:
 * front cover, then left/right pages of each spread, ending with the back cover.
 * Wide screens show two-page spreads; narrow screens show one page at a time.
 */
export default function Flipbook({ faces, sections }: { faces: ReactNode[]; sections: Section[] }) {
  const wide = useWide();

  // Each leaf is [front face, back face]; -1 means a blank back.
  const leaves: [number, number][] = wide
    ? Array.from({ length: faces.length / 2 }, (_, i) => [2 * i, 2 * i + 1])
    : faces.slice(0, -1).map((_, i) => [i, -1]);
  const max = leaves.length - 1;

  // `face` anchors the reading position so it survives switching between layouts.
  const [face, setFace] = useState(0);
  const pos = wide ? Math.ceil(face / 2) : face;
  const faceAt = (p: number) => (wide ? Math.max(0, 2 * p - 1) : p);
  const visibleAt = (p: number) => (wide ? [2 * p - 1, 2 * p] : [p]).filter((f) => f >= 0);
  const visible = new Set(visibleAt(pos));

  const [seen, setSeen] = useState(() => new Set([0]));
  const [anim, setAnim] = useState<{ from: number; to: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const go = (target: number) => {
    const to = Math.max(0, Math.min(max, target));
    if (to === pos) return;
    setAnim({ from: pos, to });
    setFace(faceAt(to));
    setSeen((prev) => new Set([...prev, ...visibleAt(to)]));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAnim(null), TURN_MS + STAGGER_MS * Math.abs(to - pos) + 80);
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(pos + 1);
    if (e.key === "ArrowLeft") go(pos - 1);
  });
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const touchX = useRef<number | null>(null);
  const current = [...sections].reverse().find((s) => s.face <= Math.max(...visible)) ?? sections[0];

  return (
    <div
      className="stage flex flex-col items-center gap-5"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? pos + 1 : pos - 1);
        touchX.current = null;
      }}
    >
      <div className="book" data-closed={pos === 0}>
        {leaves.map(([front, back], i) => {
          const turned = i < pos;
          const moving = anim !== null && i >= Math.min(anim.from, anim.to) && i < Math.max(anim.from, anim.to);
          const forward = anim ? anim.to > anim.from : true;
          const order = moving && anim ? (forward ? i - anim.from : anim.from - 1 - i) : 0;
          const z = moving ? 100 + order : turned ? i + 1 : leaves.length - i + 1;
          const delay = order * STAGGER_MS;
          const fadeDelay = !wide && turned ? delay + 550 : delay;

          return (
            <div
              key={`${wide}-${i}`}
              className="leaf"
              data-turned={turned}
              style={{ zIndex: z, transitionDelay: `${delay}ms, ${fadeDelay}ms` }}
            >
              <div
                className={`face ${front === 0 ? "face-cover" : ""}`}
                data-active={visible.has(front)}
                data-seen={seen.has(front)}
                inert={!visible.has(front)}
              >
                {faces[front]}
                {front === 0 && pos === 0 && (
                  <button type="button" onClick={() => go(1)} className="absolute inset-0 cursor-pointer" aria-label="Open passport" />
                )}
              </div>
              <div className="face face-back" data-active={visible.has(back)} data-seen={seen.has(back)} inert={!visible.has(back)}>
                {back >= 0 ? faces[back] : <div className="paper-sheet h-full" />}
              </div>
            </div>
          );
        })}

        {/* Bookmark slips sticking out of the right edge (wide screens) */}
        <nav aria-label="Passport sections" className="absolute top-[5%] left-[calc(100%-14px)] z-0 hidden flex-col gap-2 min-[900px]:flex">
          {sections.map((s) => {
            const active = s === current && pos > 0;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => go(wide ? Math.ceil(s.face / 2) : s.face)}
                aria-current={active ? "page" : undefined}
                className={`rounded-r-md py-1.5 pr-3 pl-6 text-left text-xs font-semibold whitespace-nowrap shadow-[2px_3px_8px_rgb(0_0_0/0.25)] transition-transform hover:translate-x-1.5 ${toneClass[s.tone]} ${active ? "translate-x-2" : ""}`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="relative z-10 flex items-center gap-4 text-paper">
        <button type="button" onClick={() => go(pos - 1)} disabled={pos === 0} aria-label="Previous page" className="grid size-10 place-items-center rounded-full bg-ink/25 backdrop-blur transition-colors hover:bg-ink/45 disabled:opacity-30">
          <Chevron dir="left" />
        </button>
        <p className="min-w-40 text-center text-sm" aria-live="polite">
          {pos === 0 ? "Tap the cover to open" : current.label}
          <span className="ml-2 font-mono text-xs opacity-60">
            {pos}/{max}
          </span>
        </p>
        <button type="button" onClick={() => go(pos + 1)} disabled={pos === max} aria-label="Next page" className="grid size-10 place-items-center rounded-full bg-ink/25 backdrop-blur transition-colors hover:bg-ink/45 disabled:opacity-30">
          <Chevron dir="right" />
        </button>
      </div>

      {/* Section chips (narrow screens) */}
      <nav aria-label="Passport sections" className="relative z-10 flex max-w-[94vw] gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible min-[900px]:hidden">
        {sections.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => go(s.face)}
            aria-current={s === current && pos > 0 ? "page" : undefined}
            className={`min-h-9 shrink-0 rounded-full px-4 text-sm font-semibold aria-[current=page]:ring-2 aria-[current=page]:ring-white aria-[current=page]:ring-offset-2 aria-[current=page]:ring-offset-canvas ${toneClass[s.tone]}`}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
