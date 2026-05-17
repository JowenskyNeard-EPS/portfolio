'use client'

import { getGPUTier } from 'detect-gpu'
import { useEffect, useState } from 'react'

export interface GPUTierState {
  tier: number
  isReady: boolean
}

const INITIAL_STATE: GPUTierState = {
  tier: 0,
  isReady: false,
}

export const useGPUTier = (): GPUTierState => {
  const [state, setState] = useState<GPUTierState>(INITIAL_STATE)

  useEffect(() => {
    let isMounted = true

    const detect = async (): Promise<void> => {
      const result = await getGPUTier()
      if (!isMounted) {
        return
      }

      setState({
        tier: result.tier,
        isReady: true,
      })
    }

    void detect()

    return () => {
      isMounted = false
    }
  }, [])

  return state
}
