'use client'

import { useEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

interface UseContactRevealOptions {
  onRevealComplete?: () => void
}

interface UseContactRevealResult {
  sectionRef: React.RefObject<HTMLElement>
  headlineInnerRef: React.RefObject<HTMLHeadingElement>
  emailRef: React.RefObject<HTMLAnchorElement>
  signalRef: React.RefObject<HTMLSpanElement>
  socialRef: React.RefObject<HTMLDivElement>
}

export const useContactReveal = ({
  onRevealComplete,
}: UseContactRevealOptions = {}): UseContactRevealResult => {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineInnerRef = useRef<HTMLHeadingElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const signalRef = useRef<HTMLSpanElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const headlineInner = headlineInnerRef.current
    const email = emailRef.current
    const signal = signalRef.current
    const social = socialRef.current

    if (!section || !headlineInner || !email || !signal || !social) {
      return undefined
    }

    if (prefersReducedMotion) {
      gsap.set([headlineInner, email, signal, social], {
        opacity: 1,
        yPercent: 0,
      })
      onRevealComplete?.()
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set(headlineInner, { yPercent: 100 })
      gsap.set([email, signal, social], { opacity: 0 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
        onComplete: onRevealComplete,
      })

      timeline.to(
        headlineInner,
        { yPercent: 0, duration: 0.9, ease: 'power3.out' },
        0,
      )

      timeline.to(email, { opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.4)
      timeline.to(signal, { opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.6)
      timeline.to(social, { opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.8)
    }, section)

    return () => {
      ctx.revert()
    }
  }, [onRevealComplete, prefersReducedMotion])

  return {
    sectionRef,
    headlineInnerRef,
    emailRef,
    signalRef,
    socialRef,
  }
}
