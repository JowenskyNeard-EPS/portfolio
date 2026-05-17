import Lenis from '@studio-freight/lenis'

const lenisEasing = (t: number): number =>
  Math.min(1, 1.001 - Math.pow(2, -10 * t))

export const createLenis = (): Lenis =>
  new Lenis({
    duration: 1.2,
    easing: lenisEasing,
    orientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 2,
  })

export type { Lenis }
