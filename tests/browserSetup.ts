/** Fixed so every VRT snapshot and every accessibility scan sees the same layout width. */
export const VIEWPORT = { width: 1280, height: 800 }

/** Browser context shared by the VRT and accessibility Playwright configs. */
export const BROWSER_CONTEXT = {
  viewport: VIEWPORT,
  reducedMotion: 'reduce',
  colorScheme: 'dark',
  deviceScaleFactor: 1,
  locale: 'en-US',
  timezoneId: 'UTC',
} as const
