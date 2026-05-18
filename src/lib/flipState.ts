import type { Flip } from 'gsap/Flip'

export type FlipState = Flip.FlipState

let flipState: FlipState | null = null
let reverseFlipState: FlipState | null = null
let reverseProjectId: string | null = null
let skipNextTransition = false

export const getFlipState = (): FlipState | null => flipState

export const setFlipState = (next: FlipState | null): void => {
  flipState = next
}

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
  skipNextTransition = true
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

export const setSkipNextTransition = (skip = true): void => {
  skipNextTransition = skip
}

export const consumeSkipNextTransition = (): boolean => {
  const skip = skipNextTransition
  skipNextTransition = false
  return skip
}

/** @deprecated Use setFlipState */
export const setForwardFlipState = setFlipState

/** @deprecated Use consumeFlipState */
export const consumeForwardFlipState = consumeFlipState
