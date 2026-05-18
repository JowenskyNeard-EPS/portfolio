'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'

import { setMainContentElement } from '@/components/core/layout/main-content-ref'

interface MainContentProps {
  children: ReactNode
}

export const MainContent = ({ children }: MainContentProps) => {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setMainContentElement(mainRef.current)

    return () => {
      setMainContentElement(null)
    }
  }, [])

  return (
    <main ref={mainRef} id="main-content" tabIndex={-1}>
      {children}
    </main>
  )
}
