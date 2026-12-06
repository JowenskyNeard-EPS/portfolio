import { TAU } from '@/components/sections/hero/scene/sceneConstants'
import type { MoonPhase } from '@/types/scene'

const SYNODIC_MONTH_DAYS = 29.530588853
const MILLISECONDS_PER_DAY = 86_400_000
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14)

export const getMoonPhase = (date: Date): MoonPhase => {
  const daysSinceNewMoon =
    (date.getTime() - REFERENCE_NEW_MOON_MS) / MILLISECONDS_PER_DAY
  const cycles = daysSinceNewMoon / SYNODIC_MONTH_DAYS
  const phase = cycles - Math.floor(cycles)

  return {
    fraction: (1 - Math.cos(phase * TAU)) / 2,
    phase,
    waxing: phase < 0.5,
  }
}
