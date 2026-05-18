export const transitionDelay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })

export const isInternalPath = (href: string): boolean =>
  href.startsWith('/') && !href.startsWith('//')

export const getPathFromHref = (href: string): string => {
  if (href.startsWith('#')) {
    return href
  }

  try {
    return new URL(href, window.location.origin).pathname
  } catch {
    return href
  }
}
