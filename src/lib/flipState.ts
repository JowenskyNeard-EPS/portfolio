import type { Flip } from 'gsap/Flip'

export type FlipState = Flip.FlipState

let flipState: FlipState | null = null
let reverseFlipState: FlipState | null = null
let reverseProjectId: string | null = null

export const consumeFlipState = (): FlipState | null => {
  const state = flipState
  flipState = null
  return state
}

export const setReverseFlipState = (
  state: FlipState,
  projectId: string,
): void => {
  reverseFlipState = state
  reverseProjectId = projectId
}
