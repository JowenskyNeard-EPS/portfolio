export const CAMERA_FOV = 35
export const CAMERA_NEAR = 0.1
export const CAMERA_FAR = 140
export const CAMERA_POSITION: [number, number, number] = [0, 1.8, 18]
export const CAMERA_ROTATION: [number, number, number] = [0, 0, 0]

export const SKY_BRIGHTNESS_NIGHT = 1
export const SKY_BRIGHTNESS_DAWN_DUSK = 0.6
export const SKY_BRIGHTNESS_DAY = 0.3

export const CLOUDS_SCALE_NIGHT = 0.6
export const CLOUDS_SCALE_DAWN_DUSK = 0.8
export const CLOUDS_SCALE_DAY = 1
export const BIRDS_SCALE_NIGHT = 0.5
export const BIRDS_SCALE_DAWN_DUSK = 0.8
export const BIRDS_SCALE_DAY = 1

export const WATER_Y = 0
export const BOAT_Z = -33
export const BOAT_SCALE = 1.25

const CAMERA_Z = CAMERA_POSITION[2]
const NEAR_DISTANCE = 10
const FAR_DISTANCE = 64
const FAR_ALPHA = 0.03
const FADE_CURVE = 0.75

export const TAU = Math.PI * 2

export const getCameraDistance = (z: number): number => CAMERA_Z - z

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(max, Math.max(min, value))
}

export const lerp = (from: number, to: number, amount: number): number => {
  return from + (to - from) * amount
}

export const smoothstep = (amount: number): number => {
  const clamped = clamp(amount, 0, 1)
  return clamped * clamped * (3 - 2 * clamped)
}

export const getDepthAlpha = (z: number): number => {
  const distance = getCameraDistance(z)
  const depthAmount = clamp(
    (distance - NEAR_DISTANCE) / (FAR_DISTANCE - NEAR_DISTANCE),
    0,
    1,
  )

  return lerp(1, FAR_ALPHA, Math.pow(depthAmount, FADE_CURVE))
}
