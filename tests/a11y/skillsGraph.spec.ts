import { expect, test, type Locator, type Page } from '@playwright/test'

import { findStory, THEMES, type Theme } from '../vrt/storyIndex'
import { openStory } from '../vrt/storyPage'

import { expectNoViolations } from './scan'

const TITLE = 'Sections/Skills/SkillsGraph'
const GRAPH_SELECTOR = '[data-skills-graph]'
const STORY_ROOT = '#storybook-root'
const LIVE_SETTLE_MS = 1000

const openGraph = async (
  page: Page,
  name: 'Static' | 'Live',
  theme: Theme = 'dark',
): Promise<Locator> => {
  const root = await openStory(page, findStory(TITLE, name).id, theme)
  return root.locator(GRAPH_SELECTOR)
}

const readGate = (graph: Locator): Locator => graph.locator('xpath=..')

const openLiveGraph = async (page: Page, theme: Theme = 'dark'): Promise<Locator> => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const graph = await openGraph(page, 'Live', theme)
  await expect(readGate(graph)).toHaveAttribute('data-live', 'true')
  return graph
}

test.describe('Skills graph', () => {
  test('graph is aria-hidden with zero tabbable descendants', async ({ page }) => {
    const graph = await openGraph(page, 'Static')

    await expect(graph).toHaveAttribute('aria-hidden', 'true')
    const tabbableCount = await graph.evaluate((svg) =>
      [svg, ...Array.from(svg.querySelectorAll('*'))].filter(
        (element) => element instanceof SVGElement && element.tabIndex >= 0,
      ).length,
    )
    expect(tabbableCount).toBe(0)

    await page.keyboard.press('Tab')
    await expect(graph.locator(':focus')).toHaveCount(0)
  })

  test('reduced motion renders no live layer', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const graph = await openGraph(page, 'Live')

    await page.waitForTimeout(LIVE_SETTLE_MS)
    await expect(readGate(graph)).not.toHaveAttribute('data-live', 'true')
  })

  test('touch pointer renders no live layer', async ({ browser }) => {
    const context = await browser.newContext({
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'no-preference',
      viewport: { width: 390, height: 800 },
    })
    const page = await context.newPage()
    const graph = await openGraph(page, 'Live')

    await page.waitForTimeout(LIVE_SETTLE_MS)
    await expect(readGate(graph)).not.toHaveAttribute('data-live', 'true')
    await context.close()
  })

  test('fine hover pointer without reduced motion mounts the live layer', async ({
    page,
  }) => {
    const graph = await openLiveGraph(page)
    await expect(graph).toHaveAttribute('aria-hidden', 'true')
  })

  for (const theme of THEMES) {
    test(`axe clean with the live layer mounted (${theme})`, async ({ page }, testInfo) => {
      await openLiveGraph(page, theme)
      await expectNoViolations(page, testInfo, {
        pageId: findStory(TITLE, 'Live').id,
        theme,
        selector: STORY_ROOT,
      })
    })
  }

  test('no console errors while the live layer runs and a node is dragged', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text())
      }
    })
    page.on('pageerror', (error) => errors.push(error.message))

    const graph = await openLiveGraph(page)
    const box = await graph.locator('circle').first().boundingBox()
    expect(box).not.toBeNull()
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + 80, box.y + 40, { steps: 8 })
      await page.mouse.up()
    }
    await page.waitForTimeout(LIVE_SETTLE_MS)

    expect(errors).toEqual([])
  })
})
