import { expect, type Locator, type Page } from '@playwright/test'

import { buildDocsUrl, buildStoryUrl, type Theme } from './storyIndex'

const ROOT_SELECTOR = '#storybook-root'
const DOCS_SELECTOR = '#storybook-docs'
const DOCS_CONTENT_SELECTOR = '.sbdocs-content'
const DOCS_LOADING_SELECTOR = '[aria-label="Content is loading..."]'

interface StorybookRender {
  type?: string
  phase?: string
  preparing?: boolean
}

interface StorybookPreviewWindow {
  __STORYBOOK_PREVIEW__?: { currentRender?: StorybookRender }
}

const FINISHED_PHASES = ['completed', 'finished', 'aborted', 'errored']

/**
 * Waits for Storybook to show the page, apply the theme and finish rendering.
 * A docs render has no `phase`; it is finished once it is no longer `preparing`.
 */
const waitForRender = async (page: Page, theme: Theme): Promise<void> => {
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
      const render = preview?.currentRender
      if (render === undefined) return false
      if (render.type === 'docs') return render.preparing === false
      return render.phase !== undefined && phases.includes(render.phase)
    },
    FINISHED_PHASES,
  )
}

/** Waits for web fonts and two frames so layout is final. */
const waitForSettled = async (page: Page): Promise<void> => {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => document.fonts.status === 'loaded')
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      }),
  )
}

/** Opens one story in the preview iframe and waits until it is ready to photograph. */
export const openStory = async (
  page: Page,
  id: string,
  theme: Theme,
): Promise<Locator> => {
  await page.goto(buildStoryUrl(id, theme))
  await waitForRender(page, theme)

  const root = page.locator(ROOT_SELECTOR)
  await expect(root.locator(':scope > *').first()).toBeAttached()
  await waitForSettled(page)

  return root
}

/** Opens one docs page in the preview iframe in the given theme and waits until it is rendered. */
export const openDocs = async (
  page: Page,
  id: string,
  theme: Theme,
): Promise<Locator> => {
  await page.goto(buildDocsUrl(id, theme))
  await waitForRender(page, theme)

  const docs = page.locator(DOCS_SELECTOR)
  await expect(docs.locator(DOCS_CONTENT_SELECTOR)).toBeAttached()
  await expect(docs.locator(DOCS_LOADING_SELECTOR)).toHaveCount(0)
  await waitForSettled(page)

  return docs
}
