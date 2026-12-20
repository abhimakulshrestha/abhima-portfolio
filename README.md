# Abhima Kulshrestha — Developer Passport

Personal portfolio as a passport you flip through, lying on a green design canvas under dappled leaf shadows. Every section is a page: name tag and photo data page, work visas, numbers, entry stamps for skills, a flight log, boarding passes for projects, endorsements and a departures page for contact.

Turn pages with the bookmark tabs, the arrow buttons, the keyboard arrow keys, or a swipe on mobile.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, fully static)
- [Tailwind CSS v4](https://tailwindcss.com) — theme tokens in `src/app/globals.css`
- Pure CSS 3D page turns, stamp and route animations — no animation libraries

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

```
public/profile.jpg     passport photo
src/
  app/                 layout, page (page order + section tabs), theme and animations
  data/profile.ts      ALL content — edit this to update the site
  lib/mrz.ts           machine-readable lines for passport and visa pages
  components/
    book/Flipbook.tsx  the flip-through passport (client component)
    canvas/            header and leaf-shadow overlay
    pages/             one file per kind of passport page
    ui/                Sheet (page wrapper), Stamp, Mrz, DotEmblem
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No environment variables needed.
