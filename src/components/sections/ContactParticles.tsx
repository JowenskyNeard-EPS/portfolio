'use client'

import { useEffect, useRef } from 'react'

import styles from './ContactParticles.module.css'

import { useReducedMotion } from '@/hooks/useReducedMotion'

const PARTICLE_COUNT = 40
const CYCLE_MS = 140_000
const PARTICLE_RADIUS = 0.5
const PARTICLE_OPACITY = 0.06

interface Particle {
  x: number
  y: number
  delay: number
}

const createParticles = (width: number, height: number): Particle[] =>
  Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    delay: Math.random() * CYCLE_MS,
  }))

export const ContactParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const startTimeRef = useRef(0)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas || prefersReducedMotion) {
      return undefined
    }

    const context = canvas.getContext('2d')

    if (!context) {
      return undefined
    }

    const resize = (): void => {
      const dpr = window.devicePixelRatio || 1
      const { innerWidth, innerHeight } = window

      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      canvas.style.width = `${innerWidth}px`
      canvas.style.height = `${innerHeight}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      particlesRef.current = createParticles(innerWidth, innerHeight)
      startTimeRef.current = performance.now()
    }

    resize()
    window.addEventListener('resize', resize)

    let frameId = 0

    const draw = (time: number): void => {
      const { innerWidth, innerHeight } = window
      context.clearRect(0, 0, innerWidth, innerHeight)

      const elapsed = time - startTimeRef.current
      const signalColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-signal')
        .trim()

      context.fillStyle = signalColor || '#c8ff00'

      for (const particle of particlesRef.current) {
        const progress =
          ((elapsed + particle.delay) % CYCLE_MS) / CYCLE_MS
        const y = innerHeight - progress * (innerHeight + 40)

        context.globalAlpha = PARTICLE_OPACITY
        context.beginPath()
        context.arc(particle.x, y, PARTICLE_RADIUS, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      frameId = window.requestAnimationFrame(draw)
    }

    frameId = window.requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(frameId)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) {
    return null
  }

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      aria-hidden="true"
    />
  )
}
