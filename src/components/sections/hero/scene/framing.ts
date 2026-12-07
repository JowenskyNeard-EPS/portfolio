import { clamp } from '@/components/sections/hero/scene/sceneConstants'

// Canvas aspect (width / height) at and above which the scene keeps its
// reference framing. Below it, content scales with the narrower view.
export const FRAMING_FULL_ASPECT = 1.6

const FRAMING_MIN_SCALE = 0.4
const FRAMING_STEPS = 40

// 1 at or above FRAMING_FULL_ASPECT, smaller below it. Rounded down to a step
// so a resize only rebuilds geometry when the framing visibly changes.
export const getFramingScale = (aspect: number): number => {
  if (!Number.isFinite(aspect) || aspect >= FRAMING_FULL_ASPECT) {
    return 1
  }

  const scale = clamp(aspect / FRAMING_FULL_ASPECT, FRAMING_MIN_SCALE, 1)

  return Math.floor(scale * FRAMING_STEPS) / FRAMING_STEPS
}
