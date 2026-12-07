import { FRAMING_FULL_ASPECT } from '@/components/sections/hero/scene/framing'
import {
  CAMERA_FOV,
  CAMERA_POSITION,
} from '@/components/sections/hero/scene/sceneConstants'

export type SkyPoint = [number, number, number]

export const SKY_REFERENCE_ASPECT = 1.85
export const SKY_MIN_SCREEN_Y = 0.3

const TAN_HALF_FOV = Math.tan((CAMERA_FOV * Math.PI) / 360)
const [CAMERA_X, CAMERA_Y, CAMERA_Z] = CAMERA_POSITION

export const MOON_SCREEN_X = 0.78
export const MOON_SCREEN_Y = 0.76
export const MOON_DISTANCE = 100
export const MOON_RADIUS = 3.5
const MOON_EDGE_MARGIN = 0.06

// Below the full-framing aspect the moon moves inward so its whole outline
// stays inside the view, with a margin of MOON_EDGE_MARGIN of the half width.
export const getMoonScreenX = (framingScale: number): number => {
  if (framingScale >= 1) {
    return MOON_SCREEN_X
  }

  const aspect = framingScale * FRAMING_FULL_ASPECT
  const moonHalfWidth = MOON_RADIUS / (TAN_HALF_FOV * MOON_DISTANCE)
  const maxScreenX =
    (aspect * (1 - MOON_EDGE_MARGIN) - moonHalfWidth) / SKY_REFERENCE_ASPECT

  return Math.min(MOON_SCREEN_X, maxScreenX)
}

export const getSkyUnitsPerScreenY = (distance: number): number => {
  return TAN_HALF_FOV * distance
}

export const getSkyUnitsPerScreenX = (distance: number): number => {
  return TAN_HALF_FOV * SKY_REFERENCE_ASPECT * distance
}

export const getSkyPlanePoint = (
  screenX: number,
  screenY: number,
  distance: number,
): SkyPoint => [
  CAMERA_X + screenX * getSkyUnitsPerScreenX(distance),
  CAMERA_Y + screenY * getSkyUnitsPerScreenY(distance),
  CAMERA_Z - distance,
]

export const getSkyDomePoint = (
  screenX: number,
  screenY: number,
  radius: number,
): SkyPoint => {
  const directionX = screenX * TAN_HALF_FOV * SKY_REFERENCE_ASPECT
  const directionY = screenY * TAN_HALF_FOV
  const scale = radius / Math.hypot(directionX, directionY, 1)

  return [
    CAMERA_X + directionX * scale,
    CAMERA_Y + directionY * scale,
    CAMERA_Z - scale,
  ]
}

export const isNearMoon = (
  screenX: number,
  screenY: number,
  moonScreenX: number,
): boolean => {
  const moonScreenRadius = MOON_RADIUS / getSkyUnitsPerScreenY(MOON_DISTANCE)
  const deltaX = (screenX - moonScreenX) * SKY_REFERENCE_ASPECT
  const deltaY = screenY - MOON_SCREEN_Y
  const clearRadius = moonScreenRadius * 1.6

  return Math.hypot(deltaX, deltaY) < clearRadius
}
