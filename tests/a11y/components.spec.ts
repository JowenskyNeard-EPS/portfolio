import { expect, test, type Locator, type Page } from '@playwright/test'

import { LINE_OFFSET_MS, WRITE_MS } from '../../src/lib/yearbookMarkTiming'
import {
  DISPLAY_ASCENT,
  DISPLAY_CAP_HEIGHT,
  SANS_CAP_TOP,
} from '../../src/lib/yearbookTypeMetrics'
import { findStory, THEMES, type Theme } from '../vrt/storyIndex'
import { openStory } from '../vrt/storyPage'

const MIN_FOCUS_OUTLINE_WIDTH = 2
const MARK_SAMPLE_MS = 80
const MARK_MAX_LINES = 3
const MARK_SAMPLE_COUNT = Math.ceil(
  (WRITE_MS + (MARK_MAX_LINES - 1) * LINE_OFFSET_MS + 300) / MARK_SAMPLE_MS,
)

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
    const active = root.locator('article[data-active="true"]').first()
    return ((await active.locator('h3').textContent()) ?? '').trim()
  }

  interface LeafSnapshot {
    ariaHidden: string | null
    isInert: boolean
    outgoingComplete: string | null
    incomingComplete: string | null
    incomingState: string | null
  }

  type LeafWindow = Window & { __yb?: LeafSnapshot }

  /**
   * Records the turn state the moment the leaf mounts. The turn lasts under 1s,
   * so a slow emulated runner can finish it between two polls.
   */
  const recordLeafOnMount = (root: Locator): Promise<void> =>
    root.evaluate((element) => {
      const observer = new MutationObserver(() => {
        const leaf = element.querySelector('[data-yearbook-leaf="true"]')
        if (!(leaf instanceof HTMLElement)) {
          return
        }
        const outgoing = element.querySelector(
          'article[data-layer="turn-from"] [data-mark-state]',
        )
        const incoming = element.querySelector(
          'article[data-layer="turn-to"] [data-mark-state]',
        )
        ;(window as LeafWindow).__yb = {
          ariaHidden: leaf.getAttribute('aria-hidden'),
          isInert: leaf.inert,
          outgoingComplete: outgoing?.getAttribute('data-complete') ?? null,
          incomingComplete: incoming?.getAttribute('data-complete') ?? null,
          incomingState: incoming?.getAttribute('data-mark-state') ?? null,
        }
        observer.disconnect()
      })
      observer.observe(element, {
        childList: true,
        subtree: true,
        attributes: true,
      })
    })

  const readLeafRecord = async (page: Page): Promise<LeafSnapshot> => {
    await expect
      .poll(
        () => page.evaluate(() => (window as LeafWindow).__yb ?? null),
        { timeout: 15000 },
      )
      .not.toBeNull()
    const record = await page.evaluate(() => (window as LeafWindow).__yb)
    if (!record) {
      throw new Error('Leaf record missing after poll')
    }
    return record
  }

  /** Mark lines whose box leaves the left page, as "spread-id:line". */
  const readMarkOverflow = (root: Locator): Promise<string[]> =>
    root.evaluate((element) =>
      Array.from(element.querySelectorAll('article')).flatMap((article) => {
        const page = article.querySelector('[class*="pageLeft"]')
        if (!(page instanceof HTMLElement)) {
          return [`${article.dataset.spreadId}:no-page`]
        }
        const pageRect = page.getBoundingClientRect()
        return Array.from(article.querySelectorAll('[data-mark-line]'))
          .filter((line) => {
            const rect = line.getBoundingClientRect()
            return (
              rect.left < pageRect.left - 0.5 ||
              rect.right > pageRect.right + 0.5 ||
              rect.top < pageRect.top - 0.5 ||
              rect.bottom > pageRect.bottom + 0.5
            )
          })
          .map((line) => `${article.dataset.spreadId}:${line.textContent}`)
      }),
    )

  /** Phones, tablet portrait and landscape, then desktop. All are book mode. */
  const BOOK_WIDTHS = [360, 390, 768, 820, 1024, 1280, 1920]

  interface SpreadLayout {
    id: string
    /** Slot tops in px below the article top, so stacked spreads compare too. */
    slotTops: Record<string, number>
    markCapTop: number
    highlightCapTop: number
    titleLineCount: number
    highlightsBottom: number
    /** Top of the first footer line: the superlative, else the page counter. */
    footerTop: number
    /** Height of the article's parent: the book in book mode. */
    bookHeight: number
  }

  const MAX_HIGHLIGHTS_TO_FOOTER_GAP = 160

  const readHorizontalOverflow = (root: Locator): Promise<number> =>
    root.evaluate((element) => {
      const { scrollWidth, clientWidth } = element.ownerDocument.documentElement
      return scrollWidth - clientWidth
    })

  const LAYOUT_SLOTS = [
    'headerLeft',
    'headerRight',
    'title',
    'years',
    'counter',
    'pageNumber',
  ] as const

  const readSpreadLayout = (article: Locator): Promise<SpreadLayout> =>
    article.evaluate(
      (element, metrics) => {
        const articleTop = element.getBoundingClientRect().top
        const topOf = (node: Element | null | undefined): number =>
          node ? node.getBoundingClientRect().top - articleTop : Number.NaN
        const headers = element.querySelectorAll(
          '[data-yearbook-slot="header"]',
        )
        const markLine = element.querySelector('[data-mark-line]')
        const markSize = Number(markLine?.getAttribute('font-size'))
        const highlight = element.querySelector(
          '[data-yearbook-slot="highlights"] li',
        )
        const highlightSize = highlight
          ? parseFloat(getComputedStyle(highlight).fontSize)
          : Number.NaN
        const title = element.querySelector('[data-yearbook-slot="title"]')
        const titleStyle = title ? getComputedStyle(title) : null
        const titleLineBox = titleStyle?.lineHeight.endsWith('px')
          ? parseFloat(titleStyle.lineHeight)
          : Number(titleStyle?.lineHeight) * parseFloat(titleStyle?.fontSize ?? '')
        const footerLines = Array.from(
          element.querySelector('[data-yearbook-slot="counter"]')?.parentElement
            ?.children ?? [],
        )
        return {
          id: (element as HTMLElement).dataset.spreadId ?? '',
          slotTops: {
            headerLeft: topOf(headers[0]),
            headerRight: topOf(headers[1]),
            title: topOf(element.querySelector('[data-yearbook-slot="title"]')),
            years: topOf(element.querySelector('[data-yearbook-slot="years"]')),
            counter: topOf(
              element.querySelector('[data-yearbook-slot="counter"]'),
            ),
            pageNumber: topOf(
              element.querySelector('[data-yearbook-slot="page-number"]'),
            ),
          },
          markCapTop:
            topOf(markLine) +
            (metrics.displayAscent - metrics.displayCapHeight) * markSize,
          highlightCapTop: topOf(highlight) + metrics.sansCapTop * highlightSize,
          titleLineCount: title
            ? Math.round(title.getBoundingClientRect().height / titleLineBox)
            : Number.NaN,
          highlightsBottom:
            (element
              .querySelector('[data-yearbook-slot="highlights"]')
              ?.getBoundingClientRect().bottom ?? Number.NaN) - articleTop,
          footerTop: Math.min(...footerLines.map(topOf)),
          bookHeight:
            element.parentElement?.getBoundingClientRect().height ?? Number.NaN,
        }
      },
      {
        displayAscent: DISPLAY_ASCENT,
        displayCapHeight: DISPLAY_CAP_HEIGHT,
        sansCapTop: SANS_CAP_TOP,
      },
    )

  const waitForFrames = (page: Page): Promise<void> =>
    page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        }),
    )

  /** Every spread after it lands: turned to in book mode, as listed in stack mode. */
  const readLandedLayouts = async (
    page: Page,
    root: Locator,
  ): Promise<SpreadLayout[]> => {
    const articles = readSpreads(root)
    const spreadIds = await articles.evaluateAll((elements) =>
      elements.map((element) => (element as HTMLElement).dataset.spreadId ?? ''),
    )
    const book = root.locator('[data-mode="book"]')
    if ((await book.count()) === 0) {
      await waitForFrames(page)
      return Promise.all(
        spreadIds.map((spreadId) =>
          readSpreadLayout(
            root.locator(`article[data-spread-id="${spreadId}"]`),
          ),
        ),
      )
    }
    const next = root.getByRole('button', { name: 'Next' })
    const active = root.locator('article[data-layer="active"]')
    const layouts: SpreadLayout[] = []
    for (let index = 0; index < spreadIds.length; index += 1) {
      const spreadId = spreadIds[index]
      if (index > 0) {
        await next.click()
      }
      await expect(active).toHaveAttribute('data-spread-id', spreadId)
      await expect
        .poll(async () => book.getAttribute('data-turning'))
        .toBe('false')
      await waitForFrames(page)
      layouts.push(await readSpreadLayout(active))
    }
    return layouts
  }

  test('Next, Previous and arrow keys change the active spread', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const previous = root.getByRole('button', { name: 'Previous' })
    const next = root.getByRole('button', { name: 'Next' })
    const firstTitle = await readActiveTitle(root)

    await next.click()
    await expect
      .poll(async () => readActiveTitle(root))
      .not.toBe(firstTitle)
    const secondTitle = await readActiveTitle(root)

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

  test('a Yearbook under the book-mode width shows every spread without inert', async ({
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

    const visibleArticleCount = await root.evaluate((element) => {
      return Array.from(
        element.querySelectorAll(
          'article[data-layer="active"], article[data-layer="turn-from"], article[data-layer="turn-to"]',
        ),
      ).filter((article) => {
        if (!(article instanceof HTMLElement)) {
          return false
        }
        const wrapper = article.closest('[class*="reducedLayer"], [class*="reduced"]')
        const opacitySource = wrapper instanceof HTMLElement ? wrapper : article
        return Number(getComputedStyle(opacitySource).opacity) > 0.05
      }).length
    })
    expect(visibleArticleCount).toBeLessThanOrEqual(1)
  })

  test('leaf duplicates are aria-hidden and inert during a turn', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    const root = await openStoryByName(page, TITLE, 'Default')
    await page.waitForFunction(
      () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const next = root.getByRole('button', { name: 'Next' })
    await recordLeafOnMount(root)
    await next.click()

    const leafState = await readLeafRecord(page)
    expect(leafState.ariaHidden).toBe('true')
    expect(leafState.isInert).toBe(true)
  })

  test('after a turn exactly one spread title is in the accessibility tree', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const next = root.getByRole('button', { name: 'Next' })
    await next.click()
    const yearbook = root.locator('[data-mode="book"]')
    await expect
      .poll(async () => yearbook.getAttribute('data-turning'))
      .toBe('false')
    await expect
      .poll(async () =>
        root.evaluate((element) =>
          Array.from(element.querySelectorAll('article')).filter(
            (article) => !(article as HTMLElement).inert,
          ).length,
        ),
      )
      .toBe(1)
    await expect(
      root.locator('article[data-layer="active"]').getByRole('heading', {
        level: 3,
      }),
    ).toHaveCount(1)
  })

  test('five rapid Next presses end on chapter 4 with the live region', async ({
    page,
  }) => {
    const root = await openStoryByName(page, TITLE, 'Default')
    const next = root.getByRole('button', { name: 'Next' })
    for (let index = 0; index < 5; index += 1) {
      await next.click({ force: true })
    }
    await expect
      .poll(async () => (await readLiveRegion(root).innerText()).trim())
      .toMatch(/^Chapter 4 of 4: /)
    await expect
      .poll(async () => readActiveTitle(root))
      .toBe('Signal Yard, Junior Frontend Engineer')
  })

  test('the mark stays inside its left page at phone, tablet and desktop widths', async ({
    page,
  }) => {
    for (const width of BOOK_WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      for (const storyName of ['Default', 'Long Company Name']) {
        const root = await openStoryByName(page, TITLE, storyName)
        await expect(root.locator('[data-mark-line]').first()).toBeAttached()
        await expect
          .poll(async () => readMarkOverflow(root), {
            message: `${storyName} at ${width}px`,
          })
          .toEqual([])
      }
    }
  })

  test('page rows and the mark line up on every spread at phone, tablet and desktop widths', async ({
    page,
  }) => {
    test.setTimeout(180_000)
    for (const width of BOOK_WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      const root = await openStoryByName(page, TITLE, 'Default')
      await expect(root.locator('[data-mode="book"]')).toHaveCount(1)
      await expect(root.locator('[data-mark-line]').first()).toBeAttached()
      const layouts = await readLandedLayouts(page, root)
      expect(layouts).toHaveLength(4)
      expect(
        await readHorizontalOverflow(root),
        `horizontal overflow at ${width}px`,
      ).toBeLessThanOrEqual(0)

      const [first] = layouts
      for (const layout of layouts) {
        const at = `${layout.id} at ${width}px`
        expect(layout.titleLineCount, `title lines, ${at}`).toBeLessThanOrEqual(2)
        expect(Number.isFinite(layout.footerTop), `footer top, ${at}`).toBe(true)
        expect(
          layout.highlightsBottom,
          `highlights bottom vs footer top, ${at}`,
        ).toBeLessThanOrEqual(layout.footerTop)
        for (const slot of LAYOUT_SLOTS) {
          expect(layout.slotTops[slot], `${slot} top, ${at}`).not.toBeNaN()
          expect(
            Math.abs(layout.slotTops[slot] - first.slotTops[slot]),
            `${slot} top vs ${first.id}, ${at}`,
          ).toBeLessThanOrEqual(1)
        }
        expect(
          Math.abs(layout.slotTops.headerLeft - layout.slotTops.headerRight),
          `left vs right header, ${at}`,
        ).toBeLessThanOrEqual(1)
        expect(
          Math.abs(layout.slotTops.counter - layout.slotTops.pageNumber),
          `counter vs page number, ${at}`,
        ).toBeLessThanOrEqual(1)
        expect(
          Math.abs(layout.markCapTop - layout.highlightCapTop),
          `mark cap top vs first highlight cap top, ${at}`,
        ).toBeLessThanOrEqual(2)
        expect(
          Math.abs(layout.bookHeight - first.bookHeight),
          `book height vs ${first.id}, ${at}`,
        ).toBeLessThanOrEqual(1)
      }

      const smallestGap = Math.min(
        ...layouts.map((layout) => layout.footerTop - layout.highlightsBottom),
      )
      test.info().annotations.push({
        type: 'yearbook-layout',
        description: `${width}px: book ${first.bookHeight.toFixed(1)}px, smallest highlights-to-footer gap ${smallestGap.toFixed(1)}px`,
      })
      expect(
        smallestGap,
        `smallest highlights-to-footer gap at ${width}px`,
      ).toBeLessThanOrEqual(MAX_HIGHLIGHTS_TO_FOOTER_GAP)
    }
  })

  test('incoming mark stays blank during a turn then draws after landing', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    const root = await openStoryByName(page, TITLE, 'Default')
    await page.waitForFunction(
      () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const next = root.getByRole('button', { name: 'Next' })
    await recordLeafOnMount(root)
    await next.click()

    const yearbook = root.locator('[data-mode="book"]')
    const midTurn = await readLeafRecord(page)
    expect(midTurn.ariaHidden).toBe('true')
    expect(midTurn.isInert).toBe(true)
    expect(midTurn.outgoingComplete).toBe('true')
    expect(midTurn.incomingComplete).toBe('false')
    expect(midTurn.incomingState).toBe('blank')

    await expect
      .poll(async () => yearbook.getAttribute('data-turning'))
      .toBe('false')

    const liveMark = root.locator(
      'article[data-layer="active"] [data-mark-state]',
    )
    const states: string[] = []
    for (let sample = 0; sample < MARK_SAMPLE_COUNT; sample += 1) {
      states.push((await liveMark.getAttribute('data-complete')) ?? '')
      await page.waitForTimeout(MARK_SAMPLE_MS)
    }
    expect(states.every((state) => state === 'true' || state === 'false')).toBe(
      true,
    )
    expect(states.includes('true')).toBe(true)
    const firstTrue = states.indexOf('true')
    expect(states.slice(firstTrue).every((state) => state === 'true')).toBe(
      true,
    )
  })

  test('reduced motion keeps the incoming mark complete during the fade', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const root = await openStoryByName(page, TITLE, 'Reduced Motion')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const next = root.getByRole('button', { name: 'Next' })
    await next.click()
    await page.waitForTimeout(50)

    const incoming = root.locator(
      'article[data-layer="turn-to"] [data-mark-state]',
    )
    await expect(incoming).toHaveAttribute('data-complete', 'true')
  })
})

test.describe('Hero', () => {
  /** Past the scene loader's idle timeout (2000ms) and its fallback delay. */
  const SCENE_MOUNT_WINDOW_MS = 2500
  /** CSS module class on the scene poster; posterHidden sits on the same element. */
  const POSTER_SELECTOR = '[class*="poster"]'

  test('no scene canvas mounts at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    const root = await openStoryByName(page, 'Sections/Hero', 'Default')
    const hero = root.getByRole('region', { name: 'Introduction' })
    await expect(hero).toHaveCount(1)
    await expect(hero.locator(POSTER_SELECTOR)).toHaveCount(1)
    await expect(hero.locator(POSTER_SELECTOR)).toBeHidden()

    await page.waitForTimeout(SCENE_MOUNT_WINDOW_MS)
    await expect(hero.locator('canvas')).toHaveCount(0)
    await expect(hero.locator(POSTER_SELECTOR)).toBeHidden()

    await page.setViewportSize({ width: 1280, height: 800 })
    const desktopRoot = await openStoryByName(page, 'Sections/Hero', 'Default')
    const desktopHero = desktopRoot.getByRole('region', {
      name: 'Introduction',
    })
    await expect(desktopHero.locator(POSTER_SELECTOR)).not.toHaveCSS(
      'display',
      'none',
    )
  })
})

test.describe('WorkCard', () => {
  const TITLE = 'UI/WorkCard'
  /** 8rem columns in the 32rem story frame: two across at 1280, one at 390. */
  const METRIC_LAYOUTS = [
    { width: 1280, minPerRow: 2 },
    { width: 390, minPerRow: 1 },
  ]

  interface MetricBox {
    rowTop: number
    valueTop: number
    valueBottom: number
    labelTop: number
  }

  const readMetricBoxes = (root: Locator): Promise<MetricBox[]> =>
    root.locator('dl > div').evaluateAll((metrics) =>
      metrics.map((metric) => {
        const value = metric.querySelector('dd')?.getBoundingClientRect()
        const label = metric.querySelector('dt')?.getBoundingClientRect()
        return {
          rowTop: metric.getBoundingClientRect().top,
          valueTop: value?.top ?? Number.NaN,
          valueBottom: value?.bottom ?? Number.NaN,
          labelTop: label?.top ?? Number.NaN,
        }
      }),
    )

  for (const { width, minPerRow } of METRIC_LAYOUTS) {
    test(`metric values and labels share rows at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 })
      const root = await openStoryByName(page, TITLE, 'Default')
      const boxes = await readMetricBoxes(root)
      expect(boxes).toHaveLength(3)

      const rows = new Map<number, MetricBox[]>()
      for (const box of boxes) {
        const rowKey = Math.round(box.rowTop)
        rows.set(rowKey, [...(rows.get(rowKey) ?? []), box])
      }
      expect(
        Math.max(...Array.from(rows.values(), (row) => row.length)),
        `metrics sharing a row at ${width}px`,
      ).toBeGreaterThanOrEqual(minPerRow)

      for (const row of Array.from(rows.values())) {
        const [first] = row
        for (const box of row) {
          expect(Math.abs(box.valueTop - first.valueTop)).toBeLessThanOrEqual(1)
          expect(Math.abs(box.labelTop - first.labelTop)).toBeLessThanOrEqual(1)
        }
      }
      for (const box of boxes) {
        expect(box.labelTop).toBeGreaterThanOrEqual(box.valueBottom - 0.5)
      }
    })
  }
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
