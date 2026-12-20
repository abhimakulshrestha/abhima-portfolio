# Abhima Kulshrestha — Developer Passport

Personal portfolio built as a developer passport: the cover swings open to a data page, experience shows as visas, skills as entry stamps, a route map of the journey, projects as boarding passes, and education and awards as endorsements.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, static export-ready)
- [Tailwind CSS v4](https://tailwindcss.com) — design tokens live in `src/app/globals.css` (`@theme`)
- [Motion](https://motion.dev) — stamp and route-drawing reveals
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scrolling (off when reduced motion is on)

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

```
src/
  app/              layout, page, global styles and theme tokens
  data/profile.ts   ALL content (edit this to update the site)
  lib/mrz.ts        builds the passport's machine-readable lines
  components/
    passport/       hero: Passport, Cover, InnerCover, DataPage
    sections/       Visas, Stamps, Journey, BoardingPasses, Endorsements, Contact
    ui/             Nav, Page wrapper, SmoothScroll, ink colors
```

## Editing content

Change text, jobs, skills, projects or links in `src/data/profile.ts`. Components read from it; no copy lives in components except section intros.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No environment variables needed.
