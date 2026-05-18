'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface DeviceOrientationEventConstructor {
  requestPermission?: () => Promise<'granted' | 'denied' | 'default'>
}

const getOrientationConstructor = (): DeviceOrientationEventConstructor | null => {
  if (typeof window === 'undefined') {
    return null
  }

  return window.DeviceOrientationEvent as unknown as DeviceOrientationEventConstructor
}

export interface GyroscopeState {
  beta: number | null
  gamma: number | null
  supported: boolean
  permissionGranted: boolean
  requestPermission: () => Promise<boolean>
}

export const useGyroscope = (): GyroscopeState => {
  const [beta, setBeta] = useState<number | null>(null)
  const [gamma, setGamma] = useState<number | null>(null)
  const [permissionGranted, setPermissionGranted] = useState(false)
  const permissionRef = useRef<'unknown' | 'granted' | 'denied'>('unknown')
  const supported =
    typeof window !== 'undefined' && 'DeviceOrientationEvent' in window

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!supported || permissionRef.current === 'denied') {
      return false
    }

    if (permissionRef.current === 'granted') {
      return true
    }

    const OrientationCtor = getOrientationConstructor()

    if (!OrientationCtor) {
      return false
    }

    if (typeof OrientationCtor.requestPermission === 'function') {
      try {
        const result = await OrientationCtor.requestPermission()
        const granted = result === 'granted'
        permissionRef.current = granted ? 'granted' : 'denied'
        setPermissionGranted(granted)
        return granted
      } catch {
        permissionRef.current = 'denied'
        setPermissionGranted(false)
        return false
      }
    }

    permissionRef.current = 'granted'
    setPermissionGranted(true)
    return true
  }, [supported])

  useEffect(() => {
    if (!supported || !permissionGranted) {
      return undefined
    }

    const handleOrientation = (event: DeviceOrientationEvent): void => {
      setBeta(event.beta)
      setGamma(event.gamma)
    }

    window.addEventListener('deviceorientation', handleOrientation)

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [permissionGranted, supported])

  return {
    beta,
    gamma,
    supported,
    permissionGranted,
    requestPermission,
  }
}
