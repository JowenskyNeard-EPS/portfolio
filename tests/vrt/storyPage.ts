import { expect, type Locator, type Page } from '@playwright/test'

import { buildStoryUrl, type Theme } from './storyIndex'

const ROOT_SELECTOR = '#storybook-root'

interface StorybookPreviewWindow {
  __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } }
}

const FINISHED_PHASES = ['completed', 'finished', 'aborted', 'errored']

/** Opens one story in the preview iframe and waits until it is ready to photograph. */
export const openStory = async (
  page: Page,
  id: string,
  theme: Theme,
): Promise<Locator> => {
  await page.goto(buildStoryUrl(id, theme))

  await page.waitForFunction(
    () =>
      document.body.classList.contains('sb-show-main') &&
      !document.body.classList.contains('sb-show-errordisplay'),
  )
  await page.waitForFunction(
    (expectedTheme) => document.documentElement.dataset.theme === expectedTheme,
    theme,
  )
  await page.waitForFunction(
    (phases) => {
      const { __STORYBOOK_PREVIEW__: preview } =
        window as unknown as StorybookPreviewWindow
      const phase = preview?.currentRender?.phase
      return phase !== undefined && phases.includes(phase)
    },
    FINISHED_PHASES,
  )

  const root = page.locator(ROOT_SELECTOR)
  await expect(root.locator(':scope > *').first()).toBeAttached()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => document.fonts.status === 'loaded')
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      }),
  )

  return root
}
