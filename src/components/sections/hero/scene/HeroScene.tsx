'use client'

import { useRef } from 'react'

import { Canvas } from '@react-three/fiber'

import { useSceneActive } from '@/components/sections/hero/scene/useSceneActive'

import styles from './HeroScene.module.css'

const CANVAS_DPR: [number, number] = [1, 1.5]
const CANVAS_GL = {
  alpha: true,
  antialias: true,
  powerPreference: 'low-power',
} as const

export const HeroScene = () => {
  const sceneRef = useRef<HTMLDivElement>(null)
  const frameloop = useSceneActive(sceneRef)

  return (
    <div ref={sceneRef} className={styles.scene} aria-hidden="true">
      <Canvas dpr={CANVAS_DPR} gl={CANVAS_GL} frameloop={frameloop}>
        <mesh>
          <boxGeometry />
          <meshBasicMaterial wireframe transparent opacity={0.2} />
        </mesh>
      </Canvas>
    </div>
  )
}
