'use client'

import { useEffect } from 'react'

import { useThree } from '@react-three/fiber'

interface ContextLossGuardProps {
  onContextLost: () => void
}

export const ContextLossGuard = ({ onContextLost }: ContextLossGuardProps) => {
  const canvasElement = useThree((state) => state.gl.domElement)

  useEffect(() => {
    canvasElement.addEventListener('webglcontextlost', onContextLost)

    return () => {
      canvasElement.removeEventListener('webglcontextlost', onContextLost)
    }
  }, [canvasElement, onContextLost])

  return null
}
