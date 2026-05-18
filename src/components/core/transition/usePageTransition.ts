'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

import { useTransitionLinkInterceptor } from '@/components/core/transition/useTransitionLinkInterceptor'
import { useLenis } from '@/hooks/useLenis'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { consumeSkipNextTransition } from '@/lib/flipState'
import { getPathFromHref, transitionDelay } from '@/components/core/transition/navigationUtils'
import {
  getRouteAnnouncement,
  resolveTransitionKind,
  TRANSITION_TIMING,
} from '@/lib/transition'

type CurtainPhase = 'idle' | 'cover' | 'reveal'

export const usePageTransition = () => {
  const pathname = usePathname()
  const router = useRouter()
  const { lenis } = useLenis()
  const { prefersReducedMotion } = useReducedMotion()

  const previousPathRef = useRef(pathname)
  const isInitialMount = useRef(true)
  const isNavigatingRef = useRef(false)

  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle')
  const [curtainReverse, setCurtainReverse] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [enterWithoutMotion, setEnterWithoutMotion] = useState(false)

  const scrollToContact = useCallback((): void => {
    if (lenis) {
      lenis.scrollTo('#contact', { duration: prefersReducedMotion ? 0 : 0.8 })
      return
    }

    window.location.hash = 'contact'
  }, [lenis, prefersReducedMotion])

  const runCurtainNavigation = useCallback(
    async (href: string, reverse: boolean) => {
      const targetPath = getPathFromHref(href)

      setCurtainReverse(reverse)
      setCurtainPhase('cover')

      await transitionDelay(TRANSITION_TIMING.prefetchAtMs)
      router.prefetch(href)

      await transitionDelay(
        TRANSITION_TIMING.curtainEnterMs - TRANSITION_TIMING.prefetchAtMs,
      )

      router.push(href)
      setAnnouncement(getRouteAnnouncement(targetPath))
      setCurtainPhase('reveal')

      await transitionDelay(TRANSITION_TIMING.curtainExitMs)
      setCurtainPhase('idle')
      isNavigatingRef.current = false
    },
    [router],
  )

  const navigate = useCallback(
    async (href: string) => {
      const from = pathname
      const to = getPathFromHref(href)
      const skipCurtain = consumeSkipNextTransition()
      const kind = resolveTransitionKind(from, to, { skipCurtain })

      if (kind === 'contact') {
        scrollToContact()
        return
      }

      if (kind === 'flip' || kind === 'none') {
        router.push(href)
        setAnnouncement(getRouteAnnouncement(to))
        return
      }

      if (prefersReducedMotion) {
        router.push(href)
        setAnnouncement(getRouteAnnouncement(to))
        return
      }

      isNavigatingRef.current = true
      await runCurtainNavigation(href, kind === 'curtain-reverse')
    },
    [pathname, prefersReducedMotion, router, runCurtainNavigation, scrollToContact],
  )

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      previousPathRef.current = pathname
      return
    }

    const from = previousPathRef.current
    const to = pathname
    const skipCurtain = consumeSkipNextTransition()
    const kind = resolveTransitionKind(from, to, { skipCurtain })

    setEnterWithoutMotion(skipCurtain)
    setAnnouncement(getRouteAnnouncement(to))
    previousPathRef.current = pathname

    if (kind === 'flip' || kind === 'none' || prefersReducedMotion) {
      setCurtainPhase('idle')
      return
    }

    if (isNavigatingRef.current) {
      return
    }

    const runReveal = async (): Promise<void> => {
      isNavigatingRef.current = true
      setCurtainReverse(kind === 'curtain-reverse')
      setCurtainPhase('cover')
      await transitionDelay(TRANSITION_TIMING.curtainEnterMs)
      setCurtainPhase('reveal')
      await transitionDelay(TRANSITION_TIMING.curtainExitMs)
      setCurtainPhase('idle')
      isNavigatingRef.current = false
    }

    void runReveal()
  }, [pathname, prefersReducedMotion])

  useTransitionLinkInterceptor({
    pathname,
    onNavigate: (href) => {
      void navigate(href)
    },
    onContactScroll: scrollToContact,
  })

  return {
    pathname,
    curtainPhase,
    curtainReverse,
    announcement,
    prefersReducedMotion,
    enterWithoutMotion,
    navigate,
  }
}
