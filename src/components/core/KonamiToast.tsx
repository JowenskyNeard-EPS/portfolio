'use client'

import styles from './KonamiToast.module.css'

import { Z } from '@/lib/zIndex'

interface KonamiToastProps {
  visible: boolean
  phase: 'hidden' | 'fade-in' | 'hold' | 'fade-out'
}

export const KonamiToast = ({ visible, phase }: KonamiToastProps) => {
  if (!visible) {
    return null
  }

  const className = [styles.toast, styles[phase]].filter(Boolean).join(' ')

  return (
    <p
      className={className}
      style={{ zIndex: Z.toast }}
      aria-live="polite"
      aria-hidden={phase === 'hidden'}
    >
      nice.
    </p>
  )
}
