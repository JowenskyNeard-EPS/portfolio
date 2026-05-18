'use client'

import styles from './SoundToggle.module.css'

import { useSound } from '@/hooks/useSound'

export const SoundToggle = () => {
  const { soundEnabled, toggleSound } = useSound()

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => {
        void toggleSound()
      }}
      aria-label="Toggle sound"
      aria-pressed={soundEnabled}
    >
      {soundEnabled ? '[sound on]' : '[sound off]'}
    </button>
  )
}
