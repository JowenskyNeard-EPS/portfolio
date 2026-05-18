export const TRANSITION_TIMING = {
  curtainEnterMs: 400,
  prefetchAtMs: 200,
  curtainExitMs: 500,
  pageEnterMs: 400,
  reducedFadeMs: 150,
  maxTotalMs: 900,
} as const

export const EASE_CINEMATIC = [0.87, 0, 0.13, 1] as const
export const EASE_ENTER = [0.16, 1, 0.3, 1] as const

export const curtainVariants = {
  initial: { y: '100%' },
  animate: {
    y: '0%',
    transition: { duration: 0.4, ease: EASE_CINEMATIC },
  },
  exit: {
    y: '-100%',
    transition: { duration: 0.5, ease: EASE_ENTER },
  },
}

export const curtainReverseVariants = {
  initial: { y: '-100%' },
  animate: {
    y: '0%',
    transition: { duration: 0.4, ease: EASE_CINEMATIC },
  },
  exit: {
    y: '100%',
    transition: { duration: 0.5, ease: EASE_ENTER },
  },
}

export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_ENTER },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: EASE_ENTER },
  },
}

export const reducedPageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.15, ease: EASE_ENTER },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: EASE_ENTER },
  },
}

export type TransitionKind = 'curtain' | 'curtain-reverse' | 'flip' | 'contact' | 'none'

const WORK_DETAIL_PATTERN = /^\/work\/[^/]+$/

export const isWorkDetailPath = (pathname: string): boolean =>
  WORK_DETAIL_PATTERN.test(pathname)

export const isContactHash = (href: string): boolean =>
  href === '#contact' || href.endsWith('#contact')

export const resolveTransitionKind = (
  from: string,
  to: string,
  options: { skipCurtain: boolean },
): TransitionKind => {
  if (options.skipCurtain) {
    return 'flip'
  }

  if (isContactHash(to) || (to.includes('#contact') && from === '/')) {
    return 'contact'
  }

  if (isWorkDetailPath(to) && from === '/') {
    return 'flip'
  }

  if (from !== '/' && isWorkDetailPath(from) && to === '/') {
    return options.skipCurtain ? 'flip' : 'curtain-reverse'
  }

  if (to === '/' || to.startsWith('/work')) {
    return 'curtain'
  }

  return 'curtain'
}

export const getRouteAnnouncement = (pathname: string): string => {
  if (isWorkDetailPath(pathname)) {
    const id = pathname.split('/').pop() ?? 'project'
    return `Project detail: ${id.replace(/-/g, ' ')}`
  }

  if (pathname === '/') {
    return 'Home'
  }

  return `Navigated to ${pathname}`
}
