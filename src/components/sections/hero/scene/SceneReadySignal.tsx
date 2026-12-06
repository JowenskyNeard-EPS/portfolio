'use client'

import { useRef } from 'react'

import { addAfterEffect, useFrame } from '@react-three/fiber'

interface SceneReadySignalProps {
  onReady: () => void
}

export const SceneReadySignal = ({ onReady }: SceneReadySignalProps) => {
  const hasScheduledRef = useRef(false)

  useFrame(() => {
    if (hasScheduledRef.current) {
      return
    }

    hasScheduledRef.current = true

    const removeAfterEffect = addAfterEffect(() => {
      removeAfterEffect()
      onReady()
    })
  })

  return null
}
