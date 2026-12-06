import type { DrawWindow, OakId } from '@/types/scene'

export const DRAW_DURATION = 5.0
export const SKIP_DURATION = 0.4
export const MAX_DRAW_DELTA = 0.05
export const REVEAL_FEATHER = 0.08
export const REFLECTION_DELAY = 0.35

export const TERRAIN_DRAW_WINDOW: DrawWindow = { start: 0, end: 1.8 }

export const OAK_DRAW_WINDOWS: Record<OakId, DrawWindow> = {
  'far-left': { start: 0.8, end: 2.2 },
  'mid-right': { start: 1.2, end: 2.8 },
  'foreground-left': { start: 1.6, end: 3.3 },
}

export const MOSS_ANCHOR_DELAY = 0.2
export const MOSS_GROW_DURATION = 0.9

export const RIPPLE_APPEAR_WINDOW: DrawWindow = { start: 3.4, end: 4.0 }
export const BOAT_APPEAR_WINDOW: DrawWindow = { start: 3.6, end: 4.2 }
export const LANTERN_APPEAR_WINDOW: DrawWindow = { start: 3.9, end: 4.5 }

export const STAR_REVEAL_WINDOW: DrawWindow = { start: 0.2, end: 1.6 }
export const MOON_DRAW_WINDOW: DrawWindow = { start: 0.4, end: 1.6 }
export const CLOUD_FADE_WINDOW: DrawWindow = { start: 1.0, end: 2.4 }
export const BIRD_APPEAR_WINDOW: DrawWindow = { start: 4.4, end: 5.0 }
export const BIRD_FADE_DURATION = 0.3
