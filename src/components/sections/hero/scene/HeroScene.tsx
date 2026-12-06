'use client'

import { useMemo, useRef } from 'react'

import { Canvas } from '@react-three/fiber'

import { Moss } from '@/components/sections/hero/scene/Moss'
import { Oak } from '@/components/sections/hero/scene/Oak'
import { Terrain } from '@/components/sections/hero/scene/Terrain'
import { createOaks } from '@/components/sections/hero/scene/oakPlacements'
import { readSceneColors } from '@/components/sections/hero/scene/sceneColors'
import {
  CAMERA_FAR,
  CAMERA_FOV,
  CAMERA_NEAR,
  CAMERA_POSITION,
  CAMERA_ROTATION,
} from '@/components/sections/hero/scene/sceneConstants'
import { createTerrainHeightSampler } from '@/components/sections/hero/scene/terrainGeometry'
import { useSceneActive } from '@/components/sections/hero/scene/useSceneActive'

import styles from './HeroScene.module.css'

const CANVAS_DPR: [number, number] = [1, 1.5]
const CANVAS_GL = {
  alpha: true,
  antialias: true,
  powerPreference: 'low-power',
} as const
const CANVAS_CAMERA = {
  fov: CAMERA_FOV,
  near: CAMERA_NEAR,
  far: CAMERA_FAR,
  position: CAMERA_POSITION,
  rotation: CAMERA_ROTATION,
}

export const HeroScene = () => {
  const sceneRef = useRef<HTMLDivElement>(null)
  const frameloop = useSceneActive(sceneRef)
  const colors = useMemo(readSceneColors, [])
  const sampleHeight = useMemo(createTerrainHeightSampler, [])
  const oaks = useMemo(() => createOaks(sampleHeight), [sampleHeight])
  const mossAnchors = useMemo(
    () => oaks.flatMap((oak) => oak.anchors),
    [oaks],
  )

  return (
    <div ref={sceneRef} className={styles.scene} aria-hidden="true">
      <Canvas
        dpr={CANVAS_DPR}
        gl={CANVAS_GL}
        camera={CANVAS_CAMERA}
        frameloop={frameloop}
      >
        <Terrain color={colors.mist} sampleHeight={sampleHeight} />
        {oaks.map((oak) => (
          <Oak key={oak.id} geometry={oak.geometry} color={colors.paper} />
        ))}
        <Moss
          anchors={mossAnchors}
          color={colors.mist}
          isAnimated={frameloop !== 'demand'}
        />
      </Canvas>
    </div>
  )
}
