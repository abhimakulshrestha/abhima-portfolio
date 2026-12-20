@AGENTS.md

# Project notes

- The whole site is one flip-through passport (`src/components/book/Flipbook.tsx`). Every section is a page; there is no scrolling page.
- Page order lives in `faces` in `src/app/page.tsx`: front cover, then left/right pages in reading order, back cover last. Keep the count even. Section tabs point at a face index.
- Content lives only in `src/data/profile.ts`. Pages render it; don't hard-code resume facts in components.
- Pages size everything in `cqw` (container query width of the page) so each page scales as one unit. Use cqw inside pages, not px/rem.
- Wrap every page in `Sheet` (`src/components/ui/Sheet.tsx`); tones: paper, coral, sun, mint, sky, night, cover.
- Theme tokens (canvas green, cover blue, paper, coral, sun, mint, sky, gold) are in `src/app/globals.css` `@theme`. Use those, not new hex values.
- Fonts: Archivo (condensed `.display` class for titles, normal for body), Instrument Serif for italic accents, Space Mono for MRZ and codes.
- Animation is pure CSS: page turns (`.leaf`), stamp thuds (`.stamp-in`) and route drawing (`.draw`) fire once a page is seen (`data-seen`). No animation libraries.
- Don't run `next build` while `next dev` is running: they share `.next` and the dev server starts serving stale CSS.
- Verify with `npm run lint` and `npm run build` before calling work done.
