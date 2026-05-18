'use client'

import { useEffect } from 'react'

import { isContactHash } from '@/lib/transition'
import { getPathFromHref, isInternalPath } from '@/components/core/transition/navigationUtils'

interface UseTransitionLinkInterceptorOptions {
  pathname: string
  onNavigate: (href: string) => void
  onContactScroll: () => void
}

export const useTransitionLinkInterceptor = ({
  pathname,
  onNavigate,
  onContactScroll,
}: UseTransitionLinkInterceptorOptions): void => {
  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }

      const target = event.target

      if (!(target instanceof Element)) {
        return
      }

      const anchor = target.closest('a')

      if (!(anchor instanceof HTMLAnchorElement)) {
        return
      }

      const href = anchor.getAttribute('href')

      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return
      }

      if (anchor.target === '_blank') {
        return
      }

      if (href.startsWith('http') && !href.startsWith(window.location.origin)) {
        return
      }

      if (isContactHash(href)) {
        event.preventDefault()
        onContactScroll()
        return
      }

      if (!isInternalPath(href)) {
        return
      }

      const destination = getPathFromHref(href)

      if (destination === pathname) {
        return
      }

      event.preventDefault()
      onNavigate(href)
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [onContactScroll, onNavigate, pathname])
}
