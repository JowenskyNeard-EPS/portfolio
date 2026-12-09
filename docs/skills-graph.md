# Skills graph (decorative layer)

A decorative, interactive force graph above the Skills grouped list. The list is the content; the graph adds nothing a reader needs.

**Data.** `src/content/skills.ts` only. No ratings, years, or context lines. Uniform node radius. Links only between skills in the same category.

Category tint: opacity steps of --color-on-surface-muted / --motif-stroke, no hue. Labels shown at 768px and up; nodes only below.

**Build.** d3-force only. `next/dynamic` with `ssr: false`, mounted after an IntersectionObserver gate. Simulation positions written to the DOM via refs in rAF, never React state per tick. Async chunk <= 10 kB gz; First Load JS for `/` may grow by at most 1 kB gz (the IntersectionObserver gate); d3-force and the live layer stay in the async chunk (<= 10 kB gz).

**Interaction.** Pointer drag and hover only on `(hover: hover) and (pointer: fine)`. Hover dims other nodes with an opacity change <= 200ms. Drag reheats with alpha target <= 0.3 and settles within 2s. No tooltip, no sound, no cursor state.

**Motion.** Entrance <= 600ms ease-out, <= 24px offset, no elastic ease. Under prefers-reduced-motion and on touch: static settled layout, no simulation ticks, no pointer handlers.

**A11y contract.**
- Graph root is `aria-hidden`; no element inside is focusable, no tab stops.
- The grouped list is server-rendered and stays the accessible content.
- The graph never covers list text or focus rings and carries no text a reader needs.

**Tests.**
- Reduced motion: layout is static, no rAF ticks.
- Touch (coarse pointer): layout is static, no drag or hover.
- No focus stops: Tab skips the graph entirely.
- axe clean in dark and light.
- Grouped list present in the SSR HTML for `/`.
