'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { getMainContentElement } from '@/lib/mainContent'

export const useRouteFocus = (): void => {
  const pathname = usePathname()

  useEffect(() => {
    const main = getMainContentElement()

    if (!main) {
      return
    }

    main.focus({ preventScroll: true })
  }, [pathname])
}
