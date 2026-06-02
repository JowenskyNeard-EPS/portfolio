'use client'

import { AnimatePresence, motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useCallback, useEffect, useState } from 'react'

const ContactParticles = dynamic(
  () =>
    import('@/components/sections/contact/ContactParticles').then((mod) => ({
      default: mod.ContactParticles,
    })),
  { ssr: false },
)
import styles from './Contact.module.css'

import { personal } from '@/content/personal'
import { useContactCopy } from '@/components/sections/contact/useContactCopy'
import { useContactReveal } from '@/components/sections/contact/useContactReveal'
import { useCursor } from '@/hooks/useCursor'
import { useSectionEnterSound } from '@/components/core/sound/useSectionEnterSound'
import { useSound } from '@/hooks/useSound'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { CURSOR_STATES } from '@/lib/cursor'

const copiedVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.2, ease: [0.7, 0, 1, 1] as const },
  },
}

export const Contact = () => {
  const { setState } = useCursor()
  const { prefersReducedMotion } = useReducedMotion()
  const [particlesActive, setParticlesActive] = useState(false)
  const { playSound } = useSound()
  const { copied, copyEmail } = useContactCopy(personal.email, () => {
    playSound('contact:copy')
  })

  const handleRevealComplete = useCallback(() => {
    if (!prefersReducedMotion) {
      setParticlesActive(true)
    }
  }, [prefersReducedMotion])

  const {
    sectionRef,
    headlineInnerRef,
    emailRef,
    signalRef,
    socialRef,
  } = useContactReveal({ onRevealComplete: handleRevealComplete })

  useSectionEnterSound(sectionRef)

  useEffect(() => {
    setState(CURSOR_STATES.contact)

    return () => {
      setState(CURSOR_STATES.default)
    }
  }, [setState])

  const sectionClassName = [
    styles.section,
    prefersReducedMotion ? styles.reduced : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={sectionClassName}
      aria-label="Contact"
    >
      {particlesActive ? <ContactParticles /> : null}

      <div className={styles.content}>
        <div className={styles.headlineMask}>
          <h2 ref={headlineInnerRef} className={styles.headline}>
            Let&apos;s talk.
          </h2>
        </div>

        <address className={styles.emailBlock}>
          <a
            ref={emailRef}
            className={styles.email}
            href={`mailto:${personal.email}`}
            onClick={(event) => {
              event.preventDefault()
              void copyEmail()
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                void copyEmail()
              }
            }}
          >
            {personal.email}
          </a>

          <AnimatePresence>
            {copied ? (
              <motion.p
                className={styles.copied}
                role="status"
                aria-live="polite"
                variants={copiedVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                copied
              </motion.p>
            ) : null}
          </AnimatePresence>
        </address>
      </div>

      <footer className={styles.footer}>
        <span ref={signalRef} className={styles.signal} aria-hidden="true" />
        <nav
          ref={socialRef}
          className={styles.social}
          aria-label="Footer links"
        >
          <a
            className={styles.socialLink}
            href={personal.resume.href}
            download={personal.resume.downloadAs}
            aria-label="Download resume"
          >
            resume
          </a>
          <a
            className={styles.socialLink}
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            github
          </a>
          <a
            className={styles.socialLink}
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            linkedin
          </a>
        </nav>
      </footer>
    </section>
  )
}
