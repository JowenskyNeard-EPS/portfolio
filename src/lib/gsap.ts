import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import type { Lenis } from '@/lib/lenis'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Flip)

export { gsap, ScrollTrigger, ScrollToPlugin, Flip }

export const syncLenisWithGsap = (lenis: Lenis): (() => void) => {
  const onScroll = (): void => {
    ScrollTrigger.update()
  }

  const tickerCallback = (time: number): void => {
    lenis.raf(time * 1000)
  }

  lenis.on('scroll', onScroll)
  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)

  return () => {
    lenis.off('scroll', onScroll)
    gsap.ticker.remove(tickerCallback)
  }
}
