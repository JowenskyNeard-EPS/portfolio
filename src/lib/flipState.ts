import { Flip } from 'gsap/Flip'

type FlipState = Flip.FlipState

let forwardFlipState: FlipState | null = null
let reverseFlipState: FlipState | null = null
let reverseProjectId: string | null = null

export const setForwardFlipState = (state: FlipState): void => {
  forwardFlipState = state
}

export const consumeForwardFlipState = (): FlipState | null => {
  const state = forwardFlipState
  forwardFlipState = null
  return state
}

export const setReverseFlipState = (
  state: FlipState,
  projectId: string,
): void => {
  reverseFlipState = state
  reverseProjectId = projectId
}

export const consumeReverseFlipState = (): {
  state: FlipState
  projectId: string
} | null => {
  if (!reverseFlipState || !reverseProjectId) {
    return null
  }

  const payload = {
    state: reverseFlipState,
    projectId: reverseProjectId,
  }

  reverseFlipState = null
  reverseProjectId = null

  return payload
}
