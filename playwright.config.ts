import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.VRT_PORT ?? 6106)
const BASE_URL = `http://127.0.0.1:${PORT}`

/** Fixed so every snapshot has the same layout width and the same 150vh stories. */
const VIEWPORT = { width: 1280, height: 800 }

/**
 * Allows 0.1% of pixels to differ. That absorbs sub-pixel anti-aliasing noise
 * and still fails when a padding, border or color changes, because those touch
 * far more pixels than the threshold allows.
 */
const MAX_DIFF_PIXEL_RATIO = 0.001

/**
 * Per-pixel color tolerance (Playwright default is 0.2). At 0.2 and at 0.1 a
 * 0.02 lightness change to a ramp step went unnoticed. At 0.02 it fails. The
 * Docker render is pixel-identical between runs, so this only leaves room for
 * runner differences.
 */
const PIXEL_COLOR_THRESHOLD = 0.02

export default defineConfig({
  testDir: 'tests/vrt',
  snapshotPathTemplate: '{testDir}/__snapshots__/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 120_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  expect: {
    timeout: 15_000,
    toHaveScreenshot: {
      maxDiffPixelRatio: MAX_DIFF_PIXEL_RATIO,
      threshold: PIXEL_COLOR_THRESHOLD,
      animations: 'disabled',
      caret: 'hide',
    },
  },
  use: {
    baseURL: BASE_URL,
    viewport: VIEWPORT,
    reducedMotion: 'reduce',
    colorScheme: 'dark',
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'UTC',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: VIEWPORT },
    },
  ],
  webServer: {
    command: 'node scripts/vrt/serve.mjs',
    url: `${BASE_URL}/index.json`,
    reuseExistingServer: false,
    timeout: 30_000,
    env: { VRT_PORT: String(PORT) },
  },
})
