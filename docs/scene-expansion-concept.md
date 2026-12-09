# Scene expansion concept (hybrid)

Decision: the hero stays the only WebGL scene. Later sections inherit its line-art language through static SVG motifs, a horizon-line divider, and (optionally) token-level brightness. Dropped: typed role headline, live time/weather layer. Concept only; no code changed. "Measured" numbers come from a throwaway harness in /tmp (esbuild bundle, Node v24.14.1, coordinates to 1 decimal, 600-unit-wide box).

## 1. Principles
- One world: every motif is a fragment of the Charleston scene (oak, moss, still water, ripple, rowboat, lantern). Nothing abstract, nothing borrowed.
- One WebGL moment: the hero canvas. No second context, no persistent canvas, no pinned sections, no parallax outside the hero canvas.
- Motion is draw-on only: a stroke draws once as it enters view. No loops, no hover, no pointer or scroll coupling.
- Exception: the skills graph (docs/skills-graph.md) is an interactive decorative layer; pointer coupling is allowed there only.
- Decorative means `aria-hidden`, no focus, no text, `pointer-events: none`.
- Content never waits on a motif: text is never gated, offset, or covered by one.

## 2. Shared primitives
**(a) `DrawOnSvg` (ui).** Client wrapper, server-rendered `<path>` children, `pathLength="1"`.
- CSS default is drawn (`stroke-dasharray: 1; stroke-dashoffset: 0`), so no-JS and SSR show the finished art.
- Hook `useDrawOn(ref)`: first IntersectionObserver callback decides. Already in view: stay drawn (no flash). Below view: set `data-draw="armed"` (offset 1), on entry set `drawn` and `disconnect()`. Plays once.
- `rootMargin: '0px 0px -15% 0px'` mirrors the ScrollTrigger `start: 'top 85%'` in `useAboutReveal`, `useEmploymentItemReveal`, `useWritingSectionReveal`.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` forces drawn, `transition: none`; the hook also returns early on `useReducedMotion()` (its provider's server snapshot is `false`, so CSS carries the first paint).
- No layout shift: sized by `viewBox` aspect ratio, `position: absolute`, never in flow.
- Stagger via `--draw-index` (dynamic custom property). CSS transition only, no GSAP. About 45 lines TS, 25 CSS, under 0.6 kB gz.
- Client-component children appear in HTML and in the RSC payload (path data twice); gzip dedupes. Verify the HTML gz delta per task.

**(b) Reusable generators.** Seeded and deterministic via `rng.ts` (`createSceneRng`, offsets).

| Source | Reuse | Note |
|---|---|---|
| `rng.ts`, `sceneConstants.ts` (`lerp`, `clamp`, `TAU`) | direct | no three import |
| `terrainGeometry.ts` `createTerrainHeightSampler`, `getWaterHalfWidth` | direct | a far row gives the bank line |
| `oakGeometry.ts` `createOak(placement, sampler)` | via adapter | `BufferGeometry` plus moss anchors; drop z; `detail`, `mossStrandCount` set size |
| `mossGeometry.ts` `createMossGeometry(anchors)` | via adapter | static strands; sway is shader-side |
| `rippleGeometry.ts` | placement logic only | emit `<ellipse>`: 6 rings as path = 2.1 kB raw, ellipses about 0.4 kB |
| `boatGeometry.ts` `createBoatGeometry`, `createWakeGeometry` | via adapter | measured 0.74 kB and 0.28 kB |
| `skyTime.ts` `getSkyBrightness` | direct | imports only `sceneConstants`; section 4 only |
| `drawOnTimeline.ts`, shaders, `sceneColors.ts` | no | shader time, runtime CSS reads |

Adapter: one pure `geometryToPathData(geometry, { width, crop })` reads `position` and index, chains segments into one multi-subpath `d`, clips to a crop box. One path draws its subpaths in emit order (trunk, then limbs). Hero files untouched.

**Build time, not runtime.** Generators run in prerendering Server Components: no script, no committed generated file, no drift.
- Measured cold in Node: oak detail 1 = 8.2 ms, 13.3 kB raw / 5.6 kB gz; detail 0.5 = 4.3 / 1.9; detail 0.3 = 3.0 / 1.4; moss 40 strands = 3.0 / 1.3, 20 = 1.5 / 0.7.
- Runtime would put `three` in the client chunk (`LineBuffer`, `oakGeometry` import it) against a 180 kB budget already exceeded (~191 kB per plan.mdc). Phone CPU for 5-50 ms is an estimate, not measured.
- Guard: `import 'server-only'` in the generator entry so a client import fails the build (verify on Next 14.2.35).

**(c) Horizon divider (`HorizonDivider`, Server Component).** One 1px line from `--margin` to `100% - var(--margin)`, zero height, no added spacing (tokens.mdc). `aria-hidden` div, not `<hr>`. Anchored to the bottom edge of the previous section (`bottom: 0`, inside its `--section-space` padding): About, Skills, Employment and Writing CSS give sections an opaque `background-color: var(--color-void)` and later sections paint over earlier ones, so a seam motif must never extend down into the next section.
- `waterline`: flat line plus 2-3 flat ellipses (rng placement); ripples draw 200 ms after the line.
- `bank`: 24-40 point low profile from the terrain sampler with its 10% gaps (`GAP_PROBABILITY`), max 8 px.
- At most 0.8 kB raw each; draws left to right in `--duration-draw-long`. Takes a `children` slot for a seam motif.

**(d) Tokens.** `tokens.css` has no OKLCH (hex plus `color-mix(in srgb)`); keep that. Alpha over existing tokens survives a later OKLCH move.
- `--motif-stroke: color-mix(in srgb, var(--color-mist) 25%, transparent)`; `--motif-stroke-faint` at 14%. Never `--color-signal`.
- `--duration-draw: 1600ms`, `--duration-draw-long: 2400ms`, `--motif-draw-stagger: 120ms`; mobile block shortens draw to 800ms. No new `--z-*`, no hue tokens.

**(e) Server/client boundary.** `src/app/page.tsx` is a Server Component. `About.tsx`, `Employment.tsx`, `Writing.tsx`, `WorkDetail.tsx` are `'use client'`; `Skills.tsx` is not. Generators and `server-only` code are never imported in a `'use client'` file.
- Seam motifs: Server Components composed in `page.tsx` between sections (`HorizonDivider` and its `children` slot). No section file changes.
- Motifs inside a section (Work, Writing): a Server Component built in `page.tsx` and passed to the client section as a slot prop (`motif={...}`); the section only renders `{motif}`.
- The only client piece is `DrawOnSvg`, which receives server-rendered paths as `children`.
- Unverified: slot props into a `next/dynamic` section (About, Employment). Prefer seam composition; prove the slot in task 7.

## 3. Per-section motifs
| Section | Motif | Where / size | Draws | Mobile (<=767) | Legibility risk |
|---|---|---|---|---|---|
| Seams | `HorizonDivider`, `bank` or `waterline` | previous section's bottom edge, 1px, <=0.8 kB | line, then ripples | kept, 800ms | none, in padding. Skills has mist rules per group: one divider above it only |
| Work (not mounted) | oak canopy edge plus hanging moss, faint | top-right band, about 2.5:1 crop, 240-420px, <=4.5 kB; `WorkMotif` slot prop from `page.tsx` | trunk, limbs, moss at +0.6s | hidden (about 2 kB gz still ships) | high until layout exists: 16px clear of every text box at 768, 1024, 1280, 1440 |
| Writing (not mounted) | 3 concentric ripple ellipses | right of the label, about 160px, <=0.5 kB; `WritingRipples` slot prop from `page.tsx` | outer ring last | hidden | low |
| About | rowboat and wake on the About/Skills waterline, lantern a plain paper circle | `HorizonBoat` (core/layout) is the `children` of the seam `HorizonDivider` in `page.tsx`; about 120px wide, 56px tall, <=1.2 kB, 77.5% x; a second one sits at 30% x on the Skills/Experience waterline | line, then boat | hidden; hidden <=1024 (62ch text reaches about 86% x at 768) | none above 1024 |
| Skills | divider only | seam | n/a | kept | n/a |
| Experience | divider above; closing motif deferred | n/a | n/a | n/a | n/a |

The lantern stays plain paper outside the hero. `--color-signal` is already the cursor dot, so a second signal element per viewport would break scarcity.

## 4. Time-of-day
Not worth shipping in v1. Hero factors (`SKY_BRIGHTNESS_*`: night 1, dawn/dusk 0.6, day 0.3) on a 0.25 stroke give 0.075 by day, which reads as missing. A remapped 1 / 0.85 / 0.7 moves 0.25 to 0.175, imperceptible in one visit, and needs a hydration island on Eastern time, not the visitor's. If wanted: one `--motif-brightness` set at mount from `getSkyBrightness`, opacity only (optional task 11).

## 5. Budgets
- WebGL: zero new contexts, canvases, or draw calls.
- SVG raw: seam 0.8 kB; Work 4.5; Writing 0.5; About boat 1.2. Per section <=6 kB; total <=16 kB raw, <=7 kB gz (5 seams plus Work, Writing, boat = 10.2 kB). Mobile poster <=3 kB.
- Lighthouse: production Desktop and Mobile stay at current levels (100 / 97+ per you; I could not run it). h1 stays the LCP element, CLS 0 (out of flow), one IntersectionObserver per motif, disconnected after play.
- Contrast: motifs carry no text. A stroke that could cross `--color-mist` text stays <=0.25 alpha (5.10:1; 0.30 = 4.56, 0.35 = 4.10 fails AA; computed from tokens.css hex). Text stays >=12px; none added.

## 6. Rule changes (task 1 delta)
Already handled by branch `chore/plan-scene-update`: plan.mdc:44 (Removed list entry) and plan.mdc:57-60 (sky, camera shipped; DOM layer dropped). Not in this task. That branch is not found locally or on origin, and plan.mdc here still has the old text.

| File:line | Now | Change |
|---|---|---|
| plan.mdc:40 | "opacity and small y only" | Append "Exception: motif draw-on (stroke-dashoffset, once, CSS only)." |
| plan.mdc:41 | "...Site-wide expansion of the scene concept is a pending concept task; revisit the no-WebGL rule first." | Replace last sentence: "Decided: hybrid. Later sections use static SVG motifs; see docs/scene-expansion-concept.md." |
| plan.mdc:42 | "every other section sits on plain void. The glow and the concentric-circle background are legacy..." | "Sections sit on void and carry aria-hidden SVG motifs and horizon dividers. No pointer glow. Motifs never use signal or sit inside the text measure." |
| base.mdc:13 | "No WebGL anywhere else." | Append "Static SVG motifs are not WebGL." |
| base.mdc:33 | transform-only | Append "Exception: stroke-dashoffset on aria-hidden SVG motif paths." |
| animation.mdc:66 | reveals <=600ms | Add "Motif draw-on <=1800ms, once, CSS transition." |
| tokens.mdc:21, tokens.css:10 | `--color-glow` | Remove with the glow (task 6); add motif tokens |
| tokens.mdc:26 | signal rules | Add "Motifs never use signal." |
| components.mdc atoms table | n/a | Add `<DrawOnSvg>`, `<HorizonDivider>` |

Nothing conflicts with the Removed list: motifs are not parallax, pinning, or smooth scroll.

**Poster and glow.** `public/hero/scene-poster.svg` (480 B, three concentric rings at 800,400) is the `.poster` mask in `HeroSceneLoader.module.css`. On desktop it is the first paint and stays through the idle wait (`IDLE_TIMEOUT_MS` 2000) and lazy import; `SceneReadySignal` then calls `onReady` after the first rendered frame and `posterHidden` fades it over `--poster-fade-duration` 400ms; the scene draws on from blank (`DRAW_DURATION` 5.0). A finished poster would flash complete, vanish, redraw. Split the roles:
- Mobile (<=767), no WebGL2, load or error fallback: full line-art poster (bank, far oak, ripples, art upper right, clear of text), <=3 kB, from the task 3 generators.
- Desktop first paint: a 1px horizon line only. **Recommended: two CSS states, one new SVG.** Default `.poster` is a CSS-only line (`linear-gradient` of `--motif-stroke`, 1px, at the hero horizon; exact y confirmed by frame capture): no asset, no request. `@media (max-width: 767px)` and `.poster[data-poster='full']` switch the mask to the new `scene-poster.svg`.
- CSS picks mobile, not JS: `getBreakpointServerSnapshot` returns `'desktop'`, so a JS choice would paint the line on mobile until hydration. The loader sets `data-poster='full'` when `canUseWebGL2()` is false, and via a new `onFailure` on `HeroSceneErrorBoundary` and `SceneUnavailable` (both render null silently today). Fade logic unchanged; the line fades with the poster. Reduced motion renders one complete frame, so the line crossfades to it. No-JS desktop shows the line only.
- Rejected: one SVG with a desktop mask variant. It needs the same selection logic and ships the full poster bytes to desktop. Expected: the browser fetches only the matching mask; confirm in Network.

**Glow (removed in task 6):** `HeroBackground.tsx`, `.background` and `.backgroundWrap` in `Hero.module.css`, `--color-glow`. It was a second pointer listener beside `CameraRig` and the cursor trail, under a transparent canvas. Touch devices parked it at -20%/-20% (invisible; centered under reduced motion). Its `transition: background` likely does nothing since gradients do not interpolate (not verified in a browser).

## 7. Cursor, focus, Reduce Motion
- Cursor: `pointer-events: none`, no hover states, nothing reacts to the dot trail (`--z-cursor` 40 stays on top).
- Focus: no tab stops; behind content by DOM order, so signal focus rings are never covered. Anchor jumps land at `scroll-padding-top` (header plus `--space-4`), so the seam is in view and draws on arrival.
- Reduce Motion: fully drawn, instant, no observer; matches the hero's single frame.
- Smooth scroll passes every seam once; each plays once.

## 8. Tasks (one branch each; optional marked)
| # | Branch | Scope | Files | Budget | Verify |
|---|---|---|---|---|---|
| 1 | chore/rules-scene-expansion | Section 6 delta only | rules/{plan,base,animation,tokens,components}.mdc, tokens.css:10 | docs | diff read |
| 2 | feat/motif-draw-on | `DrawOnSvg`, `useDrawOn`, tokens, story | ui/DrawOnSvg.*, hooks/useDrawOn.ts, tokens.css | <0.6 kB gz JS | story, reduced motion, no-JS drawn, CLS 0, below-fold plays once |
| 3 | feat/motif-paths | `geometryToPathData`, crop, `server-only` | lib/motifs/* (server only) | build <15 ms | /tmp script: same string twice, byte budgets, hero files untouched; build fails if imported client-side |
| 4 | feat/horizon-divider | `HorizonDivider` with `children` slot; mount at hero/About, About/Skills, Skills/Experience | core/layout/HorizonDivider.*, `page.tsx` | <=0.8 kB each | prod Lighthouse both, 320-1440 shots, HTML gz delta, line visible above next section's void |
| 5 | refactor/hero-poster | CSS horizon line, full mobile/fallback poster, `data-poster`, `onFailure` | scene-poster.svg, HeroSceneLoader.{tsx,module.css}, HeroSceneErrorBoundary.tsx | <=3 kB, none on desktop | desktop frames (first paint, scene start, mid draw-on); mobile and `--disable-3d-apis` shots; Network shows no mask on desktop; mobile Lighthouse |
| 6 | refactor/remove-hero-glow | Remove glow | HeroBackground.tsx, Hero.module.css, tokens | -1 listener | hero compare, no unused token |
| 7 | feat/motif-work (optional, waits for Work mount) | `WorkMotif` Server Component, slot into Work | work/WorkMotif.tsx, `page.tsx` | <=4.5 kB | text-box rect check at 4 widths; slot works |
| 8 | feat/motif-about-boat (optional) | `AboutBoat` as the seam divider's `children`; no About.tsx change | about/AboutBoat.tsx, `page.tsx` | <=1.2 kB | shots at 1024+, hidden below, no signal color |
| 9 | feat/motif-writing (optional, waits for Writing mount) | `WritingRipples`, slot into Writing | writing/WritingRipples.tsx, `page.tsx` | <=0.5 kB | rect check |
| 10 | feat/motif-closing (deferred) | Page-end motif, Server Component after `<Employment />` in `page.tsx` | employment/EmploymentClosing.tsx | <=5 kB | revisit after 1-6 |
| 11 | feat/motif-time-of-day (optional, skip) | `--motif-brightness` | one island | <=0.3 kB | day, dusk, night shots |

Commit scopes come from the existing list (`motion`, `layout`, `tokens`, `hero`, `rules`).

## 9. Decisions and open risks
Decisions:
1. Run tasks 1-6 now. Tasks 7 (Work) and 9 (Writing) wait until those sections mount. 8 and 10 are optional.
2. Remove the hero glow; replace the mobile poster (split roles, section 6).
3. The `stroke-dashoffset` exception to transform-only is approved.
4. The lantern stays plain paper outside the hero.
5. No closing motif for now (task 10 deferred); revisit after tasks 1-6.

Open risks:
1. `chore/plan-scene-update` is not found; task 1 assumes it lands first.
2. Slot props into `next/dynamic` sections and `server-only` on Next 14.2.35 are unproven; tasks 3 and 8 must show it.
3. Task 5 touches hero files (`onFailure`); keep it a no-behavior-change refactor for the animated path.
