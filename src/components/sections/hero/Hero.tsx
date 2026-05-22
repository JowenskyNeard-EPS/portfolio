'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

import styles from './Hero.module.css'

import { HeroBackground } from '@/components/sections/hero/HeroBackground'
import { HeroScrollIndicator } from '@/components/sections/hero/HeroScrollIndicator'
import { personal } from '@/content/personal'
import { useCursor } from '@/hooks/useCursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { gsap } from '@/lib/gsap'

const HERO_REVEAL_FALLBACK_MS = 3200

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const backgroundWrapRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const { setState } = useCursor()

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    setState('hero')

    return () => {
      setState('default')
    }
  }, [setState])

  useEffect(() => {
    const backgroundWrap = backgroundWrapRef.current

    if (!backgroundWrap || prefersReducedMotion) {
      return undefined
    }

    const handleHeroFadeout = (): void => {
      gsap.to(backgroundWrap, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
    }

    window.addEventListener('hero:fadeout', handleHeroFadeout)

    return () => {
      window.removeEventListener('hero:fadeout', handleHeroFadeout)
    }
  }, [prefersReducedMotion])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const headline = headlineRef.current
    const tagline = taglineRef.current
    const indicator = indicatorRef.current

    if (!section || !headline || !tagline || !indicator) {
      return undefined
    }

    if (prefersReducedMotion) {
      progressRef.current = 1
      gsap.set([headline, tagline, indicator], { opacity: 1, scale: 1 })
      return undefined
    }

    const progress = { value: 0 }
    const revealTargets = [headline, tagline, indicator]

    const ctx = gsap.context(() => {
      gsap.to(progress, {
        value: 1,
        duration: 1.4,
        delay: 0.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          progressRef.current = progress.value
        },
      })

      gsap.fromTo(
        headline,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.2,
          delay: 1.2,
          ease: 'power2.out',
          immediateRender: false,
        },
      )

      gsap.fromTo(
        tagline,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: 1.8,
          ease: 'power2.out',
          immediateRender: false,
        },
      )

      gsap.fromTo(
        indicator,
        { opacity: 0, scale: 1 },
        {
          opacity: 1,
          scale: 1.2,
          duration: 0.35,
          delay: 2.4,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut',
          immediateRender: false,
        },
      )
    }, section)

    const revealFallback = window.setTimeout(() => {
      gsap.set(revealTargets, { opacity: 1, scale: 1 })
    }, HERO_REVEAL_FALLBACK_MS)

    return () => {
      window.clearTimeout(revealFallback)
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${prefersReducedMotion ? styles.reduced : ''}`}
      aria-label="Introduction"
    >
      <div ref={backgroundWrapRef} className={styles.backgroundWrap}>
        <HeroBackground progressRef={progressRef} sectionRef={sectionRef} />
      </div>
      <div className={styles.content}>
        <h1 ref={headlineRef} className={styles.headline}>
          {personal.name}
        </h1>
        <p ref={taglineRef} className={styles.tagline}>
          {personal.tagline}
        </p>
      </div>
      <HeroScrollIndicator indicatorRef={indicatorRef} />
    </section>
  )
}
