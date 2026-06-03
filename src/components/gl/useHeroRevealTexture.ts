'use client'

import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'

import {
  createHeroRevealTexture,
  disposeHeroRevealTexture,
} from '@/lib/heroRevealTexture'

export const useHeroRevealTexture = (
  materialRef: RefObject<THREE.ShaderMaterial | null>,
  placeholderTexture: THREE.DataTexture,
): void => {
  const revealTextureRef = useRef<THREE.CanvasTexture | null>(null)

  useEffect(() => {
    let cancelled = false

    void createHeroRevealTexture().then((texture) => {
      if (cancelled) {
        disposeHeroRevealTexture(texture)
        return
      }

      revealTextureRef.current = texture

      const material = materialRef.current
      if (material) {
        material.uniforms.uRevealTexture.value = texture
      }
    })

    return () => {
      cancelled = true

      if (revealTextureRef.current) {
        disposeHeroRevealTexture(revealTextureRef.current)
        revealTextureRef.current = null
      }

      placeholderTexture.dispose()
    }
  }, [materialRef, placeholderTexture])
}
