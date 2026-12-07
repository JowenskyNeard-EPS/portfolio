# Jowensky Neard

A single-page portfolio where the site is the work — motion, interaction, and restraint as the argument.

## The idea

Most portfolios list projects. This one is a project. The scroll, the cursor, the shader, the graph — each is a deliberate choice about how software should feel. Craftsmanship here is not decoration. It is the point.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS + CSS custom properties
- GSAP · Framer Motion
- Three.js · React Three Fiber
- Lenis
- d3-force
- Tone.js
- Vercel

## Structure

Features live together. Section UI, hooks, and helpers sit in the same folder under `src/components/sections/` (`about/`, `work/`, `skills/`, etc.). Shared shell pieces split under `src/components/core/` (`cursor/`, `sound/`, `transition/`, and the rest). Global hooks and lib stay at `src/hooks/` and `src/lib/` only when they are truly cross-cutting. One component per file. Content never lives inside components — it lives in `src/content/`.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

Bundle analysis:

```bash
npm run analyze
```

## Storybook

```bash
npm run storybook
npm run storybook:build
npm run vrt
npm run a11y
```

Live: [storybook.jowensky.com](https://storybook.jowensky.com). Deploy on Vercel with the Other preset: `npm ci`, `npm run storybook:build`, output `storybook-static`. UI changes must keep Visual regression and Accessibility green.

## Content

Placeholder copy and assets are intentional. Replace before shipping.

| File | What to update |
|------|----------------|
| `src/content/personal.ts` | Name, email, links, domain, about fragments, company |
| `src/content/work.ts` | Projects, visuals in `public/work/`, URLs |
| `src/content/skills.ts` | Skills, years, context |
| `src/content/employment.ts` | Roles, dates, highlights |
| `src/content/writing.ts` | Posts, dates, excerpts |

Set `domain` in `personal.ts` to match production before deploy.

## Notes

**Fonts.** Display, sans, and mono use stand-ins from `@fontsource` until licensed files are added to `public/fonts/` and paths are updated in `src/lib/fonts.ts`.

**Performance.** Initial JS is budgeted under ~180kb gzip. Heavy sections lazy-load. Run `npm run analyze` after meaningful bundle changes.

**Console.** One intentional `console.log` — open DevTools on the live site to find it.

**Cursor rules.** `.cursor/rules/` holds project conventions. Read them before changing architecture or motion.
