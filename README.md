# Jowensky Neard

A single-page portfolio where the site is the work — motion, interaction, and restraint as the argument.

Live: [jowensky.com](https://jowensky.com) · Design system: [storybook.jowensky.com](https://storybook.jowensky.com)

## The idea

Most portfolios list projects. This one is a project. The scroll, the cursor, the scene — each is a deliberate choice about how software should feel. Craftsmanship here is not decoration. It is the point.

## Stack

- Next.js 14 (App Router)
- TypeScript strict
- CSS Modules with OKLCH design tokens
- GSAP · Framer Motion
- Three.js via React Three Fiber (hero scene only)
- Storybook · Playwright · axe-core

## Design system

OKLCH tokens live in `design-tokens/tokens.json`. `npm run tokens:build` generates CSS and TypeScript under `src/styles/`. Dark is the site theme; light is available in Storybook. UI atoms live in `src/components/ui/` (Button, Link, Tag, Label, Icon, Disclosure, DrawOnSvg, Reveal). Details: [design-tokens/README.md](design-tokens/README.md).

## Quality gates

- `npx tsc --noEmit` — type check
- `npm run lint` — ESLint, zero warnings
- `npm run tokens:check` — token round trip, gamut, contrast
- Visual regression — Playwright screenshots of every Storybook story in dark and light ([tests/vrt/README.md](tests/vrt/README.md))
- Accessibility — axe-core on every story and docs page in dark and light ([tests/a11y/README.md](tests/a11y/README.md))
- CI required jobs: Type check, lint, build · Visual regression · Accessibility
- First Load JS budget: under 180kb gzip (currently ~191 kB)

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run storybook    # http://localhost:6006
npm run vrt:docker   # visual regression in the pinned Playwright image
npm run a11y:docker  # accessibility checks in the same image
```

## Structure

```
src/
  app/            App Router pages and metadata
  components/
    core/         Shell: header, cursor trail, layout, easter eggs
    sections/     hero, about, skills, employment, work, writing
    ui/           Design-system atoms and stories
  content/        All copy and personal facts
  hooks/          Shared hooks
  lib/            Fonts, metadata, motifs, utilities
  stories/        Design-system docs (Overview, tokens)
  styles/         Tokens, reset, fonts
```

## Content

| File | What to update |
|------|----------------|
| `src/content/personal.ts` | Name, email, links, domain, about |
| `src/content/work.ts` | Projects, visuals in `public/work/`, URLs |
| `src/content/skills.ts` | Skill groups |
| `src/content/employment.ts` | Roles, dates, highlights |
| `src/content/writing.ts` | Posts, dates, excerpts |

Set `domain` in `personal.ts` to match production before deploy.

## Docs

- [docs/scene-expansion-concept.md](docs/scene-expansion-concept.md) — design note for hybrid SVG motifs outside the hero WebGL scene

## Notes

**Fonts.** Display, sans, and mono use stand-ins from `@fontsource` until licensed files are added to `public/fonts/` and paths are updated in `src/lib/fonts.ts`.

**Console.** One intentional `console.log` in production — open DevTools on the live site to find it.

**Cursor rules.** `.cursor/rules/` holds project conventions. Read them before changing architecture or motion.
