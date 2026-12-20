@AGENTS.md

# Project notes

- Content lives only in `src/data/profile.ts`. Components render it; don't hard-code resume facts in components.
- Theme: developer passport. Tokens (cover navy, foil gold, mint security paper, stamp inks) are in `src/app/globals.css` `@theme`. Use those, not new hex values.
- Fonts: Instrument Serif (headings), IBM Plex Sans (body), Space Mono only for the passport MRZ lines.
- The passport open/close is pure CSS (`.book` / `.cover-hinge` in globals.css), toggled by `data-open`. Keep it CSS so it never depends on JS animation frames.
- Motion (`motion/react`) is used only for in-view reveals in Stamps and Journey. Respect `useReducedMotion`.
- Don't run `next build` while `next dev` is running: they share `.next` and the dev server starts serving stale CSS.
- Verify with `npm run lint` and `npm run build` before calling work done.
