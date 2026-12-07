import {
  TAU,
  clamp,
} from '@/components/sections/hero/scene/sceneConstants'
import type { MoonPhase } from '@/types/scene'

const MILLISECONDS_PER_DAY = 86_400_000
const UNIX_EPOCH_JULIAN_DAY = 2440587.5
const J2000_JULIAN_DAY = 2451545
const DAYS_PER_CENTURY = 36525
const RADIANS_PER_DEGREE = Math.PI / 180

const normalizeDegrees = (degrees: number): number => {
  return ((degrees % 360) + 360) % 360
}

const sinDegrees = (degrees: number): number => {
  return Math.sin(degrees * RADIANS_PER_DEGREE)
}

// Meeus, Astronomical Algorithms, ch. 48 (low accuracy illuminated fraction).
export const getMoonPhase = (date: Date): MoonPhase => {
  const julianDay = date.getTime() / MILLISECONDS_PER_DAY + UNIX_EPOCH_JULIAN_DAY
  const centuries = (julianDay - J2000_JULIAN_DAY) / DAYS_PER_CENTURY
  const elongation = normalizeDegrees(297.8501921 + 445267.1114034 * centuries)
  const sunAnomaly = normalizeDegrees(357.5291092 + 35999.0502909 * centuries)
  const moonAnomaly = normalizeDegrees(134.9633964 + 477198.8675055 * centuries)
  const phaseAngle =
    180 -
    elongation -
    6.289 * sinDegrees(moonAnomaly) +
    2.1 * sinDegrees(sunAnomaly) -
    1.274 * sinDegrees(2 * elongation - moonAnomaly) -
    0.658 * sinDegrees(2 * elongation) -
    0.214 * sinDegrees(2 * moonAnomaly) -
    0.11 * sinDegrees(elongation)
  const fraction = (1 + Math.cos(phaseAngle * RADIANS_PER_DEGREE)) / 2
  const isWaxing = elongation < 180
  const cycleAmount = Math.acos(clamp(1 - 2 * fraction, -1, 1)) / TAU

  return {
    fraction,
    phase: isWaxing ? cycleAmount : 1 - cycleAmount,
    waxing: isWaxing,
  }
}
