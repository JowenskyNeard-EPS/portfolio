export type Breakpoint = 'mobile' | 'tablet' | 'desktop'

export const BREAKPOINT_MOBILE_MAX = 767
export const BREAKPOINT_TABLET_MAX = 1024

const MOBILE_QUERY = `(max-width: ${BREAKPOINT_MOBILE_MAX}px)`
const TABLET_QUERY = `(min-width: ${BREAKPOINT_MOBILE_MAX + 1}px) and (max-width: ${BREAKPOINT_TABLET_MAX}px)`

export const getBreakpointFromWidth = (width: number): Breakpoint => {
  if (width <= BREAKPOINT_MOBILE_MAX) {
    return 'mobile'
  }

  if (width <= BREAKPOINT_TABLET_MAX) {
    return 'tablet'
  }

  return 'desktop'
}

const getBreakpointFromMatchMedia = (): Breakpoint => {
  if (typeof window === 'undefined') {
    return 'desktop'
  }

  if (window.matchMedia(MOBILE_QUERY).matches) {
    return 'mobile'
  }

  if (window.matchMedia(TABLET_QUERY).matches) {
    return 'tablet'
  }

  return 'desktop'
}

export const subscribeBreakpoint = (onStoreChange: () => void): (() => void) => {
  const mobileQuery = window.matchMedia(MOBILE_QUERY)
  const tabletQuery = window.matchMedia(TABLET_QUERY)

  const handleChange = (): void => {
    onStoreChange()
  }

  mobileQuery.addEventListener('change', handleChange)
  tabletQuery.addEventListener('change', handleChange)

  return () => {
    mobileQuery.removeEventListener('change', handleChange)
    tabletQuery.removeEventListener('change', handleChange)
  }
}

export const getBreakpointSnapshot = (): Breakpoint =>
  getBreakpointFromMatchMedia()

export const getBreakpointServerSnapshot = (): Breakpoint => 'desktop'
