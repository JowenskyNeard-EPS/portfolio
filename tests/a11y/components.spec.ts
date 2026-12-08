import { expect, test, type Locator, type Page } from '@playwright/test'

import { findStory, THEMES, type Theme } from '../vrt/storyIndex'
import { openStory } from '../vrt/storyPage'

const MIN_FOCUS_OUTLINE_WIDTH = 2

const pressTab = async (page: Page, times: number): Promise<void> => {
  for (let i = 0; i < times; i += 1) {
    await page.keyboard.press('Tab')
  }
}

const openStoryByName = async (
  page: Page,
  title: string,
  name: string,
  theme: Theme = 'dark',
): Promise<Locator> => openStory(page, findStory(title, name).id, theme)

const readOutline = (target: Locator) =>
  target.evaluate((element) => {
    const { outlineStyle, outlineWidth } = getComputedStyle(element)
    return { style: outlineStyle, width: parseFloat(outlineWidth) }
  })

const expectVisibleFocusOutline = async (target: Locator): Promise<void> => {
  await expect(target).toBeFocused()
  const outline = await readOutline(target)
  expect(outline.style).toBe('solid')
  expect(outline.width).toBeGreaterThanOrEqual(MIN_FOCUS_OUTLINE_WIDTH)
}

/** A panel with a focusable child, so Tab reachability means something. */
const addButtonToPanel = async (panel: Locator): Promise<Locator> => {
  await panel.evaluate((element) => {
    const button = document.createElement('button')
    button.textContent = 'Inside panel'
    element.appendChild(button)
  })
  return panel.getByRole('button', { name: 'Inside panel', includeHidden: true })
}

test.describe('Disclosure', () => {
  const TITLE = 'UI/Disclosure'

  const readPanel = async (root: Locator, page: Page): Promise<Locator> => {
    const trigger = root.getByRole('button', { name: 'Details' })
    const panelId = await trigger.getAttribute('aria-controls')
    expect(panelId).not.toBeNull()
    return page.locator(`[id="${panelId}"]`)
  }

  test('aria-controls resolves when collapsed, expanded and right after toggling', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const trigger = root.getByRole('button', { name: 'Details' })
    const panel = await readPanel(root, page)

    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(panel).toHaveCount(1)

    await trigger.click()
    await expect(panel).toHaveCount(1, { timeout: 100 })
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(panel).toHaveCount(1)

    await trigger.click()
    await expect(panel).toHaveCount(1, { timeout: 100 })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(panel).toHaveCount(1)
  })

  test('collapsed panel is not reachable by Tab, expanded panel is', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const trigger = root.getByRole('button', { name: 'Details' })
    const panel = await readPanel(root, page)
    const insideButton = await addButtonToPanel(panel)

    await expect(panel).toBeHidden()
    await pressTab(page, 1)
    await expect(trigger).toBeFocused()
    await pressTab(page, 1)
    await expect(insideButton).not.toBeFocused()
    await expect(panel.locator(':focus')).toHaveCount(0)

    await trigger.click()
    await expect(panel).toBeVisible()
    await trigger.focus()
    await pressTab(page, 1)
    await expect(insideButton).toBeFocused()
  })

  test('region is named by its trigger', async ({ page }) => {
    const root = await openStoryByName(page, TITLE, 'Default Expanded')
    const trigger = root.getByRole('button', { name: 'Details' })
    const panel = await readPanel(root, page)
    const triggerId = await trigger.getAttribute('id')

    await expect(panel).toHaveAttribute('role', 'region')
    await expect(panel).toHaveAccessibleName('Details')
    await expect(panel).toHaveAttribute('aria-labelledby', triggerId ?? '')
    await expect(root.getByRole('region', { name: 'Details' })).toBeVisible()
  })
})

test.describe('Button', () => {
  const TITLE = 'UI/Button'

  test('a disabled Button is skipped by Tab', async ({ page }) => {
    const root = await openStoryByName(page, TITLE, 'Disabled')
    const buttons = root.getByRole('button')

    await expect(buttons).toHaveCount(2)
    await pressTab(page, 3)
    await expect(buttons.first()).not.toBeFocused()
    await expect(buttons.last()).not.toBeFocused()
    await expect(root.locator(':focus')).toHaveCount(0)
  })

  for (const key of ['Enter', 'Space']) {
    test(`${key} on an enabled Button fires exactly one click`, async ({
      page,
    }) => {
      const root = await openStoryByName(page, TITLE, 'Default')
      const button = root.getByRole('button')
      await button.evaluate((element) => {
        element.dataset.clickCount = '0'
        element.addEventListener('click', () => {
          element.dataset.clickCount = String(
            Number(element.dataset.clickCount) + 1,
          )
        })
      })

      await pressTab(page, 1)
      await expect(button).toBeFocused()
      await page.keyboard.press(key)
      await expect(button).toHaveAttribute('data-click-count', '1')
      await page.waitForTimeout(100)
      await expect(button).toHaveAttribute('data-click-count', '1')
    })
  }
})

test.describe('Link', () => {
  const TITLE = 'UI/Link'

  test('external link names the new tab and is safe', async ({ page }) => {
    const root = await openStoryByName(page, TITLE, 'External')
    const link = root.getByRole('link')

    await expect(link).toHaveAccessibleName(/opens in a new tab/i)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  test('internal link does not mention a new tab', async ({ page }) => {
    const root = await openStoryByName(page, TITLE, 'Internal')
    const link = root.getByRole('link')

    await expect(link).toHaveAccessibleName('Selected work')
    await expect(link).not.toHaveAttribute('target', '_blank')
  })
})

test.describe('Yearbook', () => {
  const TITLE = 'UI/Yearbook'

  const readLiveRegion = (root: Locator): Locator =>
    root.locator('[aria-live="polite"]')

  const readSpreads = (root: Locator): Locator => root.getByRole('article')

  const readActiveTitle = async (root: Locator): Promise<string> => {
    const active = root.locator('article[data-active="true"]')
    return (await active.locator('h3').innerText()).trim()
  }

  test('Next, Previous and arrow keys change the active spread', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const previous = root.getByRole('button', { name: 'Previous' })
    const next = root.getByRole('button', { name: 'Next' })
    const firstTitle = await readActiveTitle(root)

    await next.click()
    const secondTitle = await readActiveTitle(root)
    expect(secondTitle).not.toBe(firstTitle)

    await previous.click()
    await expect
      .poll(async () => readActiveTitle(root))
      .toBe(firstTitle)

    await next.focus()
    await page.keyboard.press('ArrowRight')
    await expect
      .poll(async () => readActiveTitle(root))
      .toBe(secondTitle)

    await page.keyboard.press('ArrowLeft')
    await expect
      .poll(async () => readActiveTitle(root))
      .toBe(firstTitle)
  })

  test('only the active spread is reachable by Tab in book mode', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    await expect(root.locator('[data-mode="book"]')).toHaveCount(1)

    const spreads = readSpreads(root)
    const spreadCount = await spreads.count()
    expect(spreadCount).toBeGreaterThan(1)

    for (let index = 0; index < spreadCount; index += 1) {
      const spread = spreads.nth(index)
      const isActive =
        (await spread.getAttribute('data-active')) === 'true'
      const isInert = await spread.evaluate(
        (element) => (element as HTMLElement).inert,
      )
      expect(isInert).toBe(!isActive)
    }

    const activeSpread = root.locator('article[data-active="true"]')
    await activeSpread.evaluate((element) => {
      const button = document.createElement('button')
      button.textContent = 'Inside active spread'
      element.appendChild(button)
    })
    const inactiveSpread = root.locator('article[data-active="false"]').first()
    await inactiveSpread.evaluate((element) => {
      const button = document.createElement('button')
      button.textContent = 'Inside inactive spread'
      element.appendChild(button)
    })

    const activeButton = root.getByRole('button', {
      name: 'Inside active spread',
    })
    const inactiveButton = root.getByRole('button', {
      name: 'Inside inactive spread',
      includeHidden: true,
    })

    await pressTab(page, 1)
    await expect(root.getByRole('button', { name: 'Next' })).toBeFocused()
    await pressTab(page, 1)
    await expect(activeButton).toBeFocused()
    await expect(inactiveButton).not.toBeFocused()
  })

  test('live region updates when the spread changes', async ({ page }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const liveRegion = readLiveRegion(root)
    const next = root.getByRole('button', { name: 'Next' })
    const firstMessage = (await liveRegion.innerText()).trim()
    expect(firstMessage).toMatch(/^Chapter 1 of \d+: /)

    await next.click()
    await expect
      .poll(async () => (await liveRegion.innerText()).trim())
      .toMatch(/^Chapter 2 of \d+: /)
    await expect
      .poll(async () => (await liveRegion.innerText()).trim())
      .not.toBe(firstMessage)
  })

  test('Previous is disabled at the start and Next at the end', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const previous = root.getByRole('button', { name: 'Previous' })
    const next = root.getByRole('button', { name: 'Next' })

    await expect(previous).toBeDisabled()
    await expect(next).toBeEnabled()

    const lastRoot = await openStoryByName(page, TITLE, 'Last Spread')
    await expect(
      lastRoot.getByRole('button', { name: 'Previous' }),
    ).toBeEnabled()
    await expect(lastRoot.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  test('stacked viewport shows every spread without inert', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    const root = await openStoryByName(page, TITLE, 'Stacked')
    await expect(root.locator('[data-mode="stack"]')).toHaveCount(1)

    const spreads = readSpreads(root)
    const spreadCount = await spreads.count()
    expect(spreadCount).toBeGreaterThan(1)

    for (let index = 0; index < spreadCount; index += 1) {
      const spread = spreads.nth(index)
      await expect(spread).toBeVisible()
      const isInert = await spread.evaluate(
        (element) => (element as HTMLElement).inert,
      )
      expect(isInert).toBe(false)
    }
  })

  test('stack mode has no controls or live region; book mode has both', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    const stacked = await openStoryByName(page, TITLE, 'Stacked')
    await expect(stacked.locator('[data-mode="stack"]')).toHaveCount(1)
    await expect(
      stacked.getByRole('button', { name: 'Previous' }),
    ).toHaveCount(0)
    await expect(stacked.getByRole('button', { name: 'Next' })).toHaveCount(0)
    await expect(readLiveRegion(stacked)).toHaveCount(0)

    const firstTitle = await readActiveTitle(stacked)
    const section = stacked.getByRole('region', {
      name: 'Experience yearbook',
    })
    await section.evaluate((element) => {
      element.tabIndex = -1
      element.focus()
    })
    await page.keyboard.press('ArrowRight')
    await expect
      .poll(async () => readActiveTitle(stacked))
      .toBe(firstTitle)

    await page.setViewportSize({ width: 1280, height: 800 })
    const book = await openStoryByName(page, TITLE, 'Default')
    await expect(book.locator('[data-mode="book"]')).toHaveCount(1)
    await expect(book.getByRole('button', { name: 'Previous' })).toHaveCount(1)
    await expect(book.getByRole('button', { name: 'Next' })).toHaveCount(1)
    await expect(readLiveRegion(book)).toHaveCount(1)
  })

  test('reduced motion keeps transforms free of 3D during a change', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Reduced Motion')
    const next = root.getByRole('button', { name: 'Next' })

    await next.click()
    await page.waitForTimeout(50)

    const hasThreeDTransform = await root.evaluate((element) => {
      const nodes = Array.from(element.querySelectorAll('*'))
      nodes.unshift(element)
      return nodes.some((node) => {
        if (!(node instanceof HTMLElement)) {
          return false
        }
        const { transform } = getComputedStyle(node)
        if (transform === 'none') {
          return false
        }
        return /matrix3d|rotateY|rotate3d|perspective/i.test(transform)
      })
    })

    expect(hasThreeDTransform).toBe(false)
  })
})

test.describe('Focus indicator', () => {
  const FOCUS_CASES = [
    { name: 'Button', title: 'UI/Button', story: 'Default', role: 'button' },
    { name: 'Link', title: 'UI/Link', story: 'Internal', role: 'link' },
    {
      name: 'Disclosure trigger',
      title: 'UI/Disclosure',
      story: 'Default',
      role: 'button',
    },
  ] as const

  for (const focusCase of FOCUS_CASES) {
    for (const theme of THEMES) {
      test(`${focusCase.name} shows a 2px solid outline (${theme})`, async ({
        page,
      }) => {
        const root = await openStoryByName(
          page,
          focusCase.title,
          focusCase.story,
          theme,
        )
        await pressTab(page, 1)
        await expectVisibleFocusOutline(root.getByRole(focusCase.role))
      })
    }
  }
})
