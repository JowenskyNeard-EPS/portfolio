'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useSyncExternalStore, type RefObject } from 'react'
import * as THREE from 'three'

import { useHeroRevealTexture } from '@/components/gl/useHeroRevealTexture'
import { useMousePosition } from '@/hooks/useMousePosition'
import {
  getHeroFormation,
  getHeroShapeMode,
  subscribeHeroFormation,
} from '@/components/sections/hero/heroFormation'
import { getShaderSource } from '@/components/gl/shaderSource'

import noiseGlsl from '@/shaders/noise.glsl'
import fragmentGlsl from '@/shaders/hero.frag.glsl'
import vertexGlsl from '@/shaders/hero.vert.glsl'

interface HeroSceneProps {
  progressRef: RefObject<number>
}

const MOUSE_LERP = 0.05
const OFFSCREEN_MOUSE = new THREE.Vector2(-1, -1)

export const HeroScene = ({ progressRef }: HeroSceneProps) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const mouseRef = useMousePosition()
  const targetMouse = useRef(new THREE.Vector2(-1, -1))
  const { viewport, size } = useThree()

  const formation = useSyncExternalStore(
    subscribeHeroFormation,
    getHeroFormation,
    () => 0,
  )

  const shapeMode = useSyncExternalStore(
    subscribeHeroFormation,
    getHeroShapeMode,
    () => 0,
  )

  const placeholderTexture = useMemo(() => {
    const texture = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)
    texture.needsUpdate = true
    return texture
  }, [])

  useHeroRevealTexture(materialRef, placeholderTexture)

  const vertexShader = useMemo(
    () => getShaderSource(vertexGlsl),
    [],
  )

  const fragmentShader = useMemo(
    () => `${getShaderSource(noiseGlsl)}\n${getShaderSource(fragmentGlsl)}`,
    [],
  )

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uFormation: { value: 0 },
      uShapeMode: { value: 0 },
      uMouse: { value: new THREE.Vector2(-1, -1) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uRevealTexture: { value: placeholderTexture },
    }),
    [placeholderTexture, size.height, size.width],
  )

  useFrame(({ clock }) => {
    const material = materialRef.current
    if (!material) {
      return
    }

    const mouse = mouseRef.current

    if (!mouse) {
      material.uniforms.uMouse.value.copy(OFFSCREEN_MOUSE)
    } else {
      const normalizedX = mouse.x / size.width
      const normalizedY = 1 - mouse.y / size.height

      targetMouse.current.x += (normalizedX - targetMouse.current.x) * MOUSE_LERP
      targetMouse.current.y += (normalizedY - targetMouse.current.y) * MOUSE_LERP
      material.uniforms.uMouse.value.copy(targetMouse.current)
    }

    material.uniforms.uTime.value = clock.getElapsedTime()
    material.uniforms.uProgress.value = progressRef.current
    material.uniforms.uFormation.value = formation
    material.uniforms.uShapeMode.value = shapeMode
    material.uniforms.uResolution.value.set(size.width, size.height)
  })

  useEffect(() => {
    const mesh = meshRef.current

    return () => {
      if (!mesh) {
        return
      }

      mesh.geometry.dispose()

      const material = mesh.material

      if (Array.isArray(material)) {
        material.forEach((item) => item.dispose())
      } else {
        material.dispose()
      }
    }
  }, [])

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  )
}
