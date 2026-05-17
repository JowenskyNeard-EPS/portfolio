# Portfolio — Full Project Plan
# Reference document for Cursor. Read before every feature.

---

## THE PREMISE

This portfolio is not a document. It is the project.
The craftsmanship of the site itself is the argument for capability.
Every decision — spacing, timing, copy, interaction — communicates the same thing:
"This person builds things at an unusually high level."

---

## PHASE 01 — CREATIVE DIRECTION

### Visual Identity

**The mark:** A minimal geometric glyph. Precision in motion.
Single angled form. Reads as both cursor and structural element.
Monochromatic. Scales from favicon to full-bleed.
Animates on load: single precise draw-on stroke, 600ms. Never repeats.

**Wordmark:** Full name. Geometric sans. Tracked slightly. Never bold.

**Identity behavior:** The restraint is the statement.

---

### Aesthetic Direction

**Core tension:** Human warmth inside machine precision.

**References:**
- Basement Studio — restraint as power
- Linear.app — dark, fast, obsessively refined
- Stripe Press — editorial intelligence
- Kubrick title sequences — slow burn, geometric, inevitable
- Naoto Fukasawa — design that disappears into function

**Not:** Particle soup. Dark mode + neon. "Look what Three.js can do."

---

### Typography System

| Role | Typeface | Weight | Use |
|------|----------|--------|-----|
| Display | Freight Display or Editorial New | 300–400 | Hero headlines |
| UI Sans | Söhne or ABC Diatype | 400–500 | Navigation, labels, body |
| Mono | Departure Mono or Berkeley Mono | 400 | Code, metadata, easter eggs |

**Scale (fluid, clamp-based):**
- Hero: `clamp(56px, 8vw, 120px)`
- Section title: `clamp(32px, 4vw, 64px)`
- Body: `clamp(15px, 1.2vw, 17px)`

**Rules:**
- Serif display = emotion. Sans UI = clarity. Mix intentionally.
- Hero leading: 0.9. Body leading: 1.75.
- Never center-align body text.
- Display tracking: -0.02em. UI: 0. Mono: 0.05em.

---

### Color Palette

**Philosophy:** One chromatic color. Everything else is light and dark.

| Token | Value | Use |
|-------|-------|-----|
| `--color-void` | `#050505` | Deep background, hero |
| `--color-ink` | `#0A0A0A` | Primary dark |
| `--color-paper` | `#F5F2ED` | Warm off-white, text on dark |
| `--color-mist` | `#8A8A8A` | Secondary text, borders |
| `--color-signal` | `#C8FF00` | The accent. One element per viewport. |

**Dark mode is the primary experience.**
`--color-signal` used sparingly. Scarcity makes it electric.
Text: `#E8E8E0` on `#050505` — warm white, never pure.

---

### Lighting & Atmosphere

- Hero: near-black void, single slow radial light tracking cursor (800ms lerp lag)
- Sections: vignette on scroll entry — edges darken, center brightens
- Depth layers: foreground at 100% opacity, background geometry at 8–15%
- `--color-signal` always feels emitting, never flat

---

### Art Direction Per Section

| Section | Direction |
|---------|-----------|
| Hero | Full-bleed void. Name resolves from noise. Subline at 1200ms. Nothing else. |
| About | Warm editorial. Near-paper tones. Serif display. Reads like a letter. |
| Work | Full-bleed cinematic. Title overlaid with mix-blend-mode. |
| Skills | Generative. Data as geometry. Breathes and reacts. |
| Employment | Typographic timeline. Dates in mono. Company names in display serif. |
| Writing | High contrast editorial. Wide margins. Magazine feel. |
| Contact | Void returns. Single line. One interaction. |

---

## PHASE 02 — UX & NARRATIVE

### Narrative Structure

**Three-act arc:**

| Act | Sections | Emotional target |
|-----|----------|-----------------|
| I — Presence | Hero | "Who is this?" |
| II — Depth | About → Work → Skills | "This person is serious." |
| III — Connection | Employment → Writing → Contact | "I want to reach out." |

---

### Scroll Experience Map

```
0vh    Hero: name resolves from void
100vh  Tagline + ambient motion begins
200vh  About: warm tonal shift, serif enters
350vh  Work: dark return, projects unfold horizontally
550vh  Skills: generative system activates
650vh  Employment: typographic timeline
750vh  Writing: editorial mode
850vh  Contact: everything strips to one line
```

**Scroll behaviors:**
- Lenis smooth scroll: damping 0.1, duration 1.2
- GSAP ScrollTrigger pins sections during reveal
- Work section: horizontal scroll
- Progress indicator: 1px line, right edge, `--color-signal` fill

---

### Information Architecture

```
/
├── Hero (fullscreen)
├── About (scroll-pinned, 2-panel)
├── Work (horizontal scroll gallery)
├── Skills (force-directed visualization)
├── Employment (vertical timeline)
├── Writing (editorial grid)
└── Contact (fullscreen, minimal)
```

**Navigation:**
- Hidden by default. Appears on intentional hover near top edge.
- Right rail: 7 dots. Active = `--color-signal` pill.
- No hamburger. No nav bar. Navigation is discovered.

---

### Interaction Philosophy

1. **Earn the motion** — nothing animates without communicating state or invitation
2. **Physics over easing** — spring physics, things overshoot slightly, settle
3. **Reward curiosity** — hidden behaviors for users who explore
4. **Restraint as luxury** — if it can be removed without losing meaning, remove it
5. **The cursor is a character** — different in each section, never just a pointer

---

### Cursor States

| Context | Behavior |
|---------|----------|
| Default | 6px dot, `--color-signal`, mix-blend-mode: exclusion |
| Text hover | Expands to text-select beam |
| Project hover | 80px circle, "VIEW" label |
| Hero | Slow light smear trail, 600ms lag |
| Contact | Breathing pulse, 3s cycle |

---

### Mobile Strategy

- Scroll-driven replaces hover-driven everywhere
- WebGL degrades to CSS equivalents
- Horizontal work scroll becomes vertical full-bleed stack
- Custom cursor removed — touch has its own language
- Particle density: 80% reduction
- Sound: off by default, opt-in toggle
- Gyroscope parallax on supported devices (hero only, subtle)

**Breakpoints:**
```
Mobile:  < 768px
Tablet:  768–1024px
Desktop: > 1024px
```

---

### Accessibility

| Concern | Solution |
|---------|----------|
| prefers-reduced-motion | All animations → instant fades. No scroll-jacking. |
| Keyboard | Full tab order. Skip links present. |
| Cursor dependency | Click/tap equivalents for all cursor interactions |
| Contrast | --color-signal on dark always passes AA |
| WebGL failure | CSS fallback, identical layout |
| Screen readers | Semantic HTML beneath all visual layers |
| Focus states | 2px --color-signal offset ring |

---

## PHASE 03 — DESIGN SYSTEM

### Design Tokens (globals.css)

```css
:root {
  /* Colors */
  --color-void:    #050505;
  --color-ink:     #0A0A0A;
  --color-paper:   #F5F2ED;
  --color-mist:    #8A8A8A;
  --color-signal:  #C8FF00;
  --color-text:    #E8E8E0;

  /* Typography */
  --font-display:  'Editorial New', 'Freight Display', serif;
  --font-sans:     'Söhne', 'ABC Diatype', sans-serif;
  --font-mono:     'Departure Mono', 'Berkeley Mono', monospace;

  /* Easing */
  --ease-enter:      cubic-bezier(0.16, 1, 0.3, 1);
  --ease-exit:       cubic-bezier(0.7, 0, 1, 1);
  --ease-cinematic:  cubic-bezier(0.87, 0, 0.13, 1);

  /* Duration */
  --duration-micro:      150ms;
  --duration-fast:       300ms;
  --duration-medium:     600ms;
  --duration-slow:       900ms;
  --duration-cinematic:  1200ms;

  /* Spacing (8pt scale) */
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-6:   24px;
  --space-8:   32px;
  --space-12:  48px;
  --space-16:  64px;
  --space-24:  96px;
  --space-32:  128px;

  /* Grid */
  --grid-cols:  12;
  --gutter:     clamp(16px, 3vw, 48px);
  --margin:     clamp(24px, 6vw, 120px);
}
```

---

### Component Atoms

| Component | Behavior |
|-----------|----------|
| `<Tag>` | Mono text, 1px border, `--color-signal` on hover |
| `<Label>` | 10px mono, 0.05em tracking, muted |
| `<Line>` | 1px rule, animated scaleX on scroll entry |
| `<Reveal>` | Overflow hidden wrapper, child translates Y on entry |
| `<Magnetic>` | Pulls children toward cursor within 80px radius |
| `<Cursor>` | Global, stateful, portal-rendered, context-aware |

---

### Motion System

**Easing:**
```ts
// lib/motion.ts
export const easings = {
  enter:    [0.16, 1, 0.3, 1],
  exit:     [0.7, 0, 1, 1],
  cinematic:[0.87, 0, 0.13, 1],
}

export const spring = {
  default:  { mass: 1, stiffness: 100, damping: 15 },
  magnetic: { mass: 1, stiffness: 200, damping: 20 },
  snappy:   { mass: 1, stiffness: 300, damping: 25 },
}
```

**Duration scale:**
```
Micro:      150ms — hover states
Fast:       300ms — UI feedback
Medium:     600ms — element entry
Slow:       900ms — section transitions
Cinematic: 1200ms — hero, full-page moments
```

**Entry choreography (every section):**
```
0ms    Label fades in
150ms  Headline mask slides up
400ms  Subtext fades in
600ms  Supporting elements stagger (80ms gap)
800ms  Interactive elements become active
```

---

### Animation Variants (lib/motion.ts)

```ts
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 }
  }
}

export const revealMask = {
  hidden: { yPercent: 105 },
  visible: {
    yPercent: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
  }
}
```

---

### Cursor System

```ts
// lib/cursor.ts
export const cursorStates = {
  default: {
    size: 8,
    background: 'var(--color-signal)',
    mixBlendMode: 'exclusion',
    lag: 0.15,
  },
  hover: {
    size: 40,
    background: 'transparent',
    border: '1px solid var(--color-signal)',
    lag: 0.12,
  },
  project: {
    size: 80,
    label: 'VIEW',
    background: 'var(--color-signal)',
    color: 'var(--color-void)',
    lag: 0.12,
  },
  hero: {
    size: 12,
    trail: true,
    lag: 0.08,
  },
  contact: {
    size: 16,
    pulse: true,
    pulseDuration: 3000,
    lag: 0.15,
  },
  text: {
    width: 2,
    height: 24,
    background: 'var(--color-signal)',
    lag: 0.05,
  }
}
```

---

### Microinteractions

**Navigation dots:**
- Default: 4px circle, `--color-mist`
- Active: 24×4px pill, `--color-signal`, spring transition 400ms
- Hover: 8px circle, `--color-paper`

**Tags:**
- Default: transparent, 1px `--color-mist` border
- Hover: `--color-signal` at 10% bg, `--color-signal` border + text
- Transition: 200ms all

**Inline links:**
- No underline default
- Hover: `--color-signal` underline slides from left, 300ms

**Scroll progress:**
- 1px fixed right edge
- `--color-signal` fill height = scroll%
- 40% opacity default, 100% on hover

---

## PHASE 04 — SECTIONS

### Hero

**Sequence:**
```
0ms    Void. Silence.
400ms  Particle noise begins (WebGL shader)
1200ms Name resolves from noise — all letters at once, like focus pulling
1800ms Tagline fades in
2400ms Scroll indicator pulses once
3000ms Ambient motion settles to idle
```

**Copy:** `"I build things that feel inevitable."`

**Technical:**
- WebGL fragment shader: simplex noise field, `uProgress` uniform driven by GSAP
- CSS fallback: `blur()` filter animating 20px → 0
- Mouse-tracking radial light: 800ms lerp lag
- Particle count scales with GPU tier and `devicePixelRatio`

---

### About

**Layout:** 2-panel, scroll-pinned. Left 5/12 text, right 7/12 visual.

**Tonal shift:** Background warms from `#050505` → `#0F0E0B` on section entry.

**Copy fragments (reveal one at a time):**
```
"I've been building on the internet
since before I knew what I was doing.

Now I know exactly what I'm doing.

I care about the 1px decisions.
The 12ms optimizations.
The interactions nobody notices
until they're missing."
```

**Easter egg:** Click right-panel visual → secondary layer reveals a personal list.

---

### Work

**Interaction model:** Horizontal scroll. 100vw × 100vh per slide.

**Each slide:**
```
Full-bleed visual (video loop or image, 70% brightness overlay)
Project name — display serif, mix-blend-mode: difference
Animated rule line
One sentence description + year
Tech tags (mono, --color-signal border on hover)
Slide counter [01/04]
```

**Cursor state:** `project` — 80px circle, "VIEW"

**On click:** FLIP expand from card to full-page detail.

**Project detail:**
```
Hero visual full-bleed
Project name — display serif, massive
One paragraph — problem, solution, impact
Technical highlights — mono, understated
Live link + repo
← Back (bottom left)
```

**Max 5 projects.** Fewer is more.

---

### Skills

**Concept:** Force-directed node graph. Skills as nodes. Categories as gravity wells.

**Behavior:**
- Entry: nodes fall with spring physics
- Idle: slow organic drift
- Hover node: expands, related highlight, unrelated dim to 20%
- Hover tooltip: skill name, years, one-line context
- Drag: nodes are draggable, graph reorganizes

**Categories (invisible gravity wells):**
Frontend / Backend / Infrastructure / Design / Systems

**Mobile fallback:** Static SVG node map, tap-to-reveal.

**Implementation:** D3 force simulation or custom spring system.

---

### Employment

**Layout:**
```
COMPANY NAME                              YEAR → YEAR
Role title
─────────────────────────────────────────────────────
One sentence. Not responsibilities. Impact. Truth.
```

**Typography:**
- Company: display serif, large, `--color-paper`
- Year: mono, right-aligned, `--color-mist`
- Role: sans, medium, `--color-mist`
- Rule: scaleX 0→1 on scroll entry
- Description: sans, body, `--color-paper` at 70%

**Hover:** Hovered company brightens, others dim.

**Copy rule:** What it meant, not what was done.

---

### Writing

**Layout:** Asymmetric editorial grid.
```
┌────────────────────┬──────────────────────────────┐
│  FEATURED          │  Short thought #1            │
│  Display serif     │  ─────────────               │
│  headline          │  Short thought #2            │
│                    │  ─────────────               │
│  2–3 line excerpt  │  Short thought #3            │
│  [DATE] [TAG]      │  [DATE]  [DATE]  [DATE]      │
└────────────────────┴──────────────────────────────┘
```

**Hover:** Hovered piece expands slightly. Others dim.
**Long hover (4s+):** Crossed-out earlier draft appears beneath excerpt.

**Tone test:** "Would a smart person find this interesting without knowing my work?"

---

### Contact

**Everything.**
```
                    Let's talk.

              [name@email.com]
```

**Behavior:**
- Click email → clipboard copy, silent
- Mono line: *"copied"* fades in then out over 1200ms
- Cursor: `contact` state, breathing pulse
- Background: slowest particle drift on the site
- Single `--color-signal` dot, bottom center, breathing

**Social links:** GitHub, LinkedIn as mono text. No icons. Bottom of viewport.

---

## PHASE 05 — MOTION & IMMERSION

### Page Transitions

**Primary — Curtain:**
```
Link click
→ Curtain rises from bottom (--color-ink, 400ms, cinematic ease)
→ At 50%: route changes, new content mounts
→ Curtain exits top (500ms, enter ease)
→ New page animates in beneath
```

**Variants:**
| Transition | Type |
|------------|------|
| Any → Project | FLIP expand from card |
| Project → Back | Reverse FLIP |
| Any → Contact | Slow fade, 800ms, no curtain |
| Any → About | Warm tint bleeds before curtain lifts |

**Max total duration: 900ms.**

---

### GSAP ScrollTrigger Plan

```ts
// Hero → About: background temperature shift
ScrollTrigger.create({
  trigger: '#about',
  start: 'top 80%',
  onEnter: () => {
    gsap.to('body', { backgroundColor: '#0F0E0B', duration: 1.2 })
    gsap.to('.hero-particles', { opacity: 0, duration: 0.8 })
  }
})

// Headline reveals: overflow:hidden + yPercent
gsap.fromTo('.fragment',
  { yPercent: 100, opacity: 0 },
  { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.about', start: 'top 60%' }
  }
)

// Work horizontal scroll
ScrollTrigger.create({
  trigger: '#work',
  start: 'top top',
  end: () => `+=${workWidth}`,
  pin: true,
  scrub: 1,
})

// Employment rule lines
gsap.fromTo('.rule-line',
  { scaleX: 0, transformOrigin: 'left' },
  { scaleX: 1, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.rule-line', start: 'top 85%' }
  }
)
```

---

### WebGL Hero Shader

```glsl
uniform float uTime;
uniform float uProgress;   // 0→1, GSAP driven
uniform vec2  uMouse;      // normalized, lerped

void main() {
  vec2 uv = vUv;
  float noise = snoise(vec2(uv * 3.0 + uTime * 0.1));
  float resolved = mix(noise, 0.0, uProgress);
  float dist = distance(uv, uMouse);
  float light = smoothstep(0.6, 0.0, dist) * 0.15;
  vec3 color = vec3(resolved * 0.1 + light);
  gl_FragColor = vec4(color, 1.0);
}
```

**CSS fallback:**
```css
.hero-bg {
  background: radial-gradient(
    ellipse at var(--mouse-x) var(--mouse-y),
    #1a1a1a 0%, #050505 60%
  );
  transition: background 0.8s ease;
}
```

---

### Particle Systems

**Hero (WebGL):**
- 800 particles desktop / 200 mobile
- 1–2px points, `#E8E8E0` at 20–60% opacity
- Slow Brownian motion, repel cursor within 80px
- On name reveal: brief convergence then disperse

**About (CSS/Canvas):**
- 40 particles, 1px circles, `--color-signal` at 8% opacity
- Float upward slowly, 120s cycle, no interaction

**Contact (CSS):**
- Single radial ripple from `--color-signal` dot
- Expands 0→200px, fades to 0, 3000ms infinite

---

### Parallax System

| Element | Speed | Max offset |
|---------|-------|------------|
| Hero background | 0.3× | 120px |
| About visual panel | 0.15× | 60px |
| Project backgrounds | 0.2× horizontal | 80px |
| Section eyebrows | 0.05× | 20px |

**Zero parallax on mobile. Zero parallax on body text. Ever.**

---

### Sound Design

**Toggle:** `[sound off]` / `[sound on]` — mono label, top-right. Crossfade 800ms.

**Ambient (Tone.js):** Generative pentatonic, never loops, volume -24dB.

**Interaction sounds:**
| Interaction | Sound |
|-------------|-------|
| Section enter | Soft sine chord |
| Project hover | Single high sine, 200ms |
| Tag hover | Subtle click, 30ms |
| Contact copy | Ascending 2-note chime |
| Easter egg | Unique tone sequence |

---

## PHASE 06 — ENGINEERING

### Stack

```
Framework:   Next.js 14 (App Router)
Language:    TypeScript (strict)
Styling:     Tailwind CSS + CSS custom properties
Animation:   GSAP 3 + Framer Motion 11
3D:          Three.js + React Three Fiber + Drei
Scroll:      Lenis (@studio-freight/lenis)
Physics:     D3-force (skills graph)
Sound:       Tone.js (opt-in only)
GPU detect:  detect-gpu
Fonts:       next/font (self-hosted)
Deploy:      Vercel
Analytics:   Vercel Analytics
```

---

### Folder Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── work/[slug]/page.tsx
├── components/
│   ├── core/
│   │   ├── Cursor.tsx
│   │   ├── SmoothScroll.tsx
│   │   ├── Noise.tsx
│   │   └── Magnetic.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Work.tsx
│   │   ├── Skills.tsx
│   │   ├── Employment.tsx
│   │   ├── Writing.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── Tag.tsx
│   │   ├── Label.tsx
│   │   ├── Line.tsx
│   │   ├── Reveal.tsx
│   │   └── NavDots.tsx
│   └── gl/
│       ├── GLCanvas.tsx
│       ├── HeroScene.tsx
│       └── shaders/
│           ├── hero.vert.glsl
│           ├── hero.frag.glsl
│           └── noise.glsl
├── hooks/
│   ├── useMousePosition.ts
│   ├── useScrollProgress.ts
│   ├── useReducedMotion.ts
│   ├── useGPUTier.ts
│   └── useMagnetic.ts
├── lib/
│   ├── gsap.ts
│   ├── lenis.ts
│   ├── motion.ts
│   ├── cursor.ts
│   ├── sound.ts
│   └── zIndex.ts
├── content/
│   ├── work.ts
│   ├── writing.ts
│   └── employment.ts
├── styles/
│   ├── globals.css
│   └── fonts.css
└── types/
    └── index.ts
```

---

### Performance Budget

```
LCP:          < 1.2s
FID:          < 50ms
CLS:          0
Bundle:       < 180kb initial (gzipped)
FPS:          60 on tier-2+ GPU, 30 graceful on tier-1
GPU memory:   < 150MB
```

**Rules:**
- Heavy components lazy loaded via `next/dynamic`, `ssr: false`
- All images via `next/image`, AVIF + WebP, blur placeholder
- Video: `.mp4` + `.webm`, max 2MB, loads after LCP
- Fonts: `next/font/local`, preload display fonts only
- GSAP: always `transform`, never layout properties
- Three.js: dispose geometry, material, texture on unmount
- `will-change`: applied only during animation, removed after

---

### Lenis Configuration

```ts
// lib/lenis.ts
{
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
  touchMultiplier: 2,
}
```

---

### Reduced Motion

Under `prefers-reduced-motion: reduce`:
- All GSAP timescale → 100 (effectively instant)
- Lenis disabled → native scroll
- Parallax disabled entirely
- Hero → static CSS gradient
- Horizontal work scroll → vertical stack
- All transitions → 150ms opacity only
- Cursor → native (hidden)

**Reduced motion mode must look intentional, not broken.**

---

## PHASE 07 — POLISH & PERSONALITY

### Copywriting Voice

**Rules:**
- Never resume language
- Never LinkedIn language
- Specific over general
- Impact over responsibility
- One self-aware line that shows humor
- One philosophical line about craft

**Test:** Could a recruiter have written this? → Rewrite.

---

### Easter Eggs

1. **Konami code** → 3s site inversion + *"nice."* in mono
2. **Logo hold (2s)** → mark deconstructs and reassembles differently
3. **Cursor idle (8s)** → subtle particle trail follows cursor
4. **Skills hidden node** → drag visible node to exact center → secret node appears
5. **Mobile gyroscope** → lay flat → particles briefly form a shape
6. **DevTools console** → styled ASCII box with GitHub link + *"built with obsession."*
7. **Writing long hover (4s)** → crossed-out earlier draft appears beneath excerpt

---

### Wow Moments

1. **The Resolve** — name materializing from noise, 400ms silence before it
2. **The Tonal Shift** — site exhales, warmth enters at About
3. **The Horizontal Reveal** — scroll direction breaks at Work
4. **The Living Graph** — skills graph responds like a living system
5. **The Contact Silence** — after everything, one line and a breathing dot

---

### Emotional Escalation

```
Entry        → Curiosity
Hero resolve → Intrigue
About        → Warmth
Work         → Respect
Skills       → Fascination
Employment   → Trust
Writing      → Connection
Contact      → Desire to reach out
Exit         → Memory. "I'm going to tell someone about this."
```

---

### AWWWARDS Scoring

| Criteria | Weight | How we score |
|----------|--------|--------------|
| Design | 30% | Asymmetric editorial, Swiss type discipline, single accent system |
| Creativity | 30% | Site IS the project. Force-directed skills. Narrative arc. Console egg. |
| Usability | 20% | Full keyboard nav, reduced motion, semantic HTML, fast load |
| Content | 20% | Copywriting passes the smart person test. Writing proves thinking. |

**The differentiator:** Emotional pacing. Quiet → loud → quiet → silence.
The jury feels it before they can name it.

---

## BUILD SEQUENCE

```
01  chore/scaffold         Next.js, TypeScript, folder structure
02  chore/tokens           CSS tokens, fonts, reset
03  feat/layout            Root layout, providers, smooth scroll
04  feat/cursor            Custom cursor, states, magnetic
05  feat/hero              Hero section, WebGL shader, particles
06  feat/about             About section, scroll reveal, tonal shift
07  feat/work              Work section, horizontal scroll, FLIP
08  feat/skills            Force-directed graph, physics
09  feat/employment        Typography timeline
10  feat/writing           Editorial grid
11  feat/contact           Contact section, copy interaction
12  feat/transitions       Curtain transitions, FLIP
13  feat/sound             Tone.js, ambient, interaction sounds
14  feat/easter-eggs       All 7 hidden interactions
15  feat/mobile            Mobile adaptations, touch
16  perf/optimization      Bundle, lazy loading, Core Web Vitals
17  chore/accessibility    Full audit, skip links, focus states
18  chore/seo              Metadata, OG images, sitemap
```

---

*End of project plan. Reference this document at the start of every feature.*
