import { defineConfig, devices } from '@playwright/test'

import { BROWSER_CONTEXT, VIEWPORT } from './tests/browserSetup'

const PORT = Number(process.env.A11Y_PORT ?? 6107)
const BASE_URL = `http://127.0.0.1:${PORT}`

/**
 * Accessibility specs have their own config, so `npx playwright test` (VRT,
 * playwright.config.ts, testDir tests/vrt) never runs them and
 * `playwright test -c playwright.a11y.config.ts` never runs VRT. Browser setup
 * is shared with VRT. Report and result folders are separate, so one run does
 * not overwrite the other's artifacts.
 */
export default defineConfig({
  testDir: 'tests/a11y',
  outputDir: 'test-results-a11y',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'a11y-report' }]],
  expect: { timeout: 15_000 },
  use: {
    baseURL: BASE_URL,
    ...BROWSER_CONTEXT,
  },
  projects: [
    {
      name: 'a11y',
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
