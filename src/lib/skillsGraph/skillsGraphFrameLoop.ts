import {
  ALPHA_MIN,
  type SkillsSimulation,
} from '@/lib/skillsGraph/skillsGraphSimulation'

export interface FrameLoop {
  start: () => void
  stop: () => void
  setVisible: (isVisible: boolean) => void
}

/** Ticks the simulation once per animation frame until it cools below ALPHA_MIN or leaves the viewport. */
export const createFrameLoop = (
  simulation: SkillsSimulation,
  onFrame: () => void,
): FrameLoop => {
  let frameId = 0
  let isInViewport = true

  const step = () => {
    simulation.tick()
    onFrame()
    if (simulation.alpha() < ALPHA_MIN) {
      frameId = 0
      return
    }
    frameId = requestAnimationFrame(step)
  }

  const start = () => {
    if (frameId !== 0 || !isInViewport) {
      return
    }
    frameId = requestAnimationFrame(step)
  }

  const stop = () => {
    cancelAnimationFrame(frameId)
    frameId = 0
  }

  const setVisible = (isVisible: boolean) => {
    isInViewport = isVisible
    if (isVisible) {
      start()
      return
    }
    stop()
  }

  return { start, stop, setVisible }
}
