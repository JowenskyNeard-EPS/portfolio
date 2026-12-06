'use client'

import { useMemo, useRef } from 'react'

import { Canvas } from '@react-three/fiber'
import type { Group } from 'three'

import { Boat } from '@/components/sections/hero/scene/Boat'
import { CameraRig } from '@/components/sections/hero/scene/CameraRig'
import { Lantern } from '@/components/sections/hero/scene/Lantern'
import { Moss } from '@/components/sections/hero/scene/Moss'
import { Oak } from '@/components/sections/hero/scene/Oak'
import { Reflection } from '@/components/sections/hero/scene/Reflection'
import { RippleRings } from '@/components/sections/hero/scene/RippleRings'
import { SceneClock } from '@/components/sections/hero/scene/SceneClock'
import { SceneReadySignal } from '@/components/sections/hero/scene/SceneReadySignal'
import { SkyLayer } from '@/components/sections/hero/scene/SkyLayer'
import { Terrain } from '@/components/sections/hero/scene/Terrain'
import { createMossGeometry } from '@/components/sections/hero/scene/mossGeometry'
import { createMossMaterial } from '@/components/sections/hero/scene/mossMaterial'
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
import { useDrawOnClock } from '@/components/sections/hero/scene/useDrawOnClock'
import { useSceneActive } from '@/components/sections/hero/scene/useSceneActive'
import type { SceneTimeUniform, SceneUniforms } from '@/types/scene'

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

export interface HeroSceneProps {
  onFirstFrame: () => void
}

export const HeroScene = ({ onFirstFrame }: HeroSceneProps) => {
  const sceneRef = useRef<HTMLDivElement>(null)
  const frameloop = useSceneActive(sceneRef)
  const drawClock = useDrawOnClock(frameloop)
  const colors = useMemo(readSceneColors, [])
  const sampleHeight = useMemo(createTerrainHeightSampler, [])
  const oaks = useMemo(() => createOaks(sampleHeight), [sampleHeight])
  const oakGeometries = useMemo(() => oaks.map((oak) => oak.geometry), [oaks])
  const timeUniform = useMemo<SceneTimeUniform>(() => ({ value: 0 }), [])
  const drawUniform = drawClock.uniform
  const sceneUniforms = useMemo<SceneUniforms>(
    () => ({ time: timeUniform, draw: drawUniform }),
    [timeUniform, drawUniform],
  )
  const boatRef = useRef<Group>(null)
  const mossGeometry = useMemo(
    () => createMossGeometry(oaks.flatMap((oak) => oak.anchors)),
    [oaks],
  )
  const mossMaterial = useMemo(
    () => createMossMaterial(colors.mist, timeUniform, drawUniform),
    [colors, timeUniform, drawUniform],
  )
  const isAnimated = frameloop !== 'demand'

  return (
    <div ref={sceneRef} className={styles.scene} aria-hidden="true">
      <Canvas
        dpr={CANVAS_DPR}
        gl={CANVAS_GL}
        camera={CANVAS_CAMERA}
        frameloop={frameloop}
      >
        <SceneClock
          timeUniform={timeUniform}
          drawClock={drawClock}
          isAnimated={isAnimated}
        />
        <SceneReadySignal onReady={onFirstFrame} />
        {isAnimated ? <CameraRig /> : null}
        <SkyLayer
          colors={colors}
          uniforms={sceneUniforms}
          isAnimated={isAnimated}
        />
        <Terrain
          color={colors.mist}
          sampleHeight={sampleHeight}
          drawUniform={drawUniform}
        />
        {oaks.map((oak) => (
          <Oak
            key={oak.id}
            geometry={oak.geometry}
            color={colors.paper}
            drawUniform={drawUniform}
          />
        ))}
        <Moss geometry={mossGeometry} material={mossMaterial} />
        <Reflection
          oakGeometries={oakGeometries}
          mossGeometry={mossGeometry}
          mossMaterial={mossMaterial}
          color={colors.paper}
          uniforms={sceneUniforms}
        />
        <RippleRings
          color={colors.mist}
          timeUniform={timeUniform}
          drawUniform={drawUniform}
        />
        <Boat
          groupRef={boatRef}
          colors={colors}
          timeUniform={timeUniform}
          drawUniform={drawUniform}
          isAnimated={isAnimated}
        />
        <Lantern
          boatRef={boatRef}
          color={colors.signal}
          timeUniform={timeUniform}
          drawUniform={drawUniform}
          isAnimated={isAnimated}
        />
      </Canvas>
    </div>
  )
}
