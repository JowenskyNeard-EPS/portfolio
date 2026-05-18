export const CURSOR_STATES = {
  default: 'default',
  hover: 'hover',
  project: 'project',
  hero: 'hero',
  contact: 'contact',
  text: 'text',
} as const

export type CursorState = (typeof CURSOR_STATES)[keyof typeof CURSOR_STATES]

export const DEFAULT_CURSOR_STATE: CursorState = CURSOR_STATES.default

/** Lerp factor per frame — applied as: current += (target - current) * lag */
export const CURSOR_LAG: Record<CursorState, number> = {
  default: 0.15,
  hover: 0.12,
  project: 0.12,
  hero: 0.08,
  contact: 0.15,
  text: 0.05,
}

export const CURSOR_SIZE: Record<CursorState, number> = {
  default: 8,
  hover: 40,
  project: 80,
  hero: 12,
  contact: 16,
  text: 24,
}

export const PROJECT_CURSOR_LABEL = 'VIEW'

export const HERO_TRAIL_COUNT = 8
export const HERO_TRAIL_OPACITY = 0.15

export const IDLE_TRAIL_COUNT = 12
export const IDLE_TRAIL_LAG = 0.04
export const IDLE_TRAIL_OPACITY = 0.1

export const MAGNETIC_RADIUS = 80
export const MAGNETIC_SPRING = {
  stiffness: 150,
  damping: 12,
} as const

export const CONTACT_PULSE_DURATION_MS = 3000

export const COARSE_POINTER_QUERY = '(pointer: coarse)'
