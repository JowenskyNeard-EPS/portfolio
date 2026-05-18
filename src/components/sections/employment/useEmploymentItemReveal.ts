'use client'

import { useEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

export const useEmploymentItemReveal = (): {
  articleRef: React.RefObject<HTMLElement>
  companyInnerRef: React.RefObject<HTMLHeadingElement>
  roleRef: React.RefObject<HTMLParagraphElement>
  ruleRef: React.RefObject<HTMLDivElement>
  descriptionRef: React.RefObject<HTMLParagraphElement>
} => {
  const articleRef = useRef<HTMLElement>(null)
  const companyInnerRef = useRef<HTMLHeadingElement>(null)
  const roleRef = useRef<HTMLParagraphElement>(null)
  const ruleRef = useRef<HTMLDivElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const article = articleRef.current
    const companyInner = companyInnerRef.current
    const role = roleRef.current
    const rule = ruleRef.current
    const description = descriptionRef.current

    if (!article || !companyInner || !role || !rule || !description) {
      return undefined
    }

    if (prefersReducedMotion) {
      gsap.set(companyInner, { yPercent: 0 })
      gsap.set(role, { opacity: 1 })
      gsap.set(rule, { scaleX: 1 })
      gsap.set(description, { opacity: 1 })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set(companyInner, { yPercent: 100 })
      gsap.set(role, { opacity: 0 })
      gsap.set(rule, { scaleX: 0 })
      gsap.set(description, { opacity: 0 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: article,
          start: 'top 85%',
          once: true,
        },
      })

      timeline.to(companyInner, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      timeline.to(
        role,
        { opacity: 1, duration: 0.5, ease: 'power3.out' },
        0.3,
      )

      timeline.to(
        rule,
        { scaleX: 1, duration: 0.8, ease: 'power3.out' },
        0.4,
      )

      timeline.to(
        description,
        { opacity: 1, duration: 0.6, ease: 'power3.out' },
        0.6,
      )
    }, article)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return {
    articleRef,
    companyInnerRef,
    roleRef,
    ruleRef,
    descriptionRef,
  }
}
