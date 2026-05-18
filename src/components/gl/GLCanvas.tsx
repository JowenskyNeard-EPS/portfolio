'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense, type ReactNode } from 'react'

import { Z } from '@/lib/zIndex'

interface GLCanvasProps {
  children: ReactNode
}

export const GLCanvas = ({ children }: GLCanvasProps) => {
  return (
    <div aria-hidden="true">
      <Canvas
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: false,
      }}
      dpr={[1, 1.5]}
      camera={{ fov: 75, near: 0.1, far: 100, position: [0, 0, 5] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: Z.base,
        pointerEvents: 'none',
      }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
    </div>
  )
}
