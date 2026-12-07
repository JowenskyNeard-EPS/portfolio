import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, type TestInfo } from '@playwright/test'
import type { AxeResults } from 'axe-core'

import type { Theme } from '../vrt/storyIndex'

import {
  AXE_TAGS,
  DISABLED_RULES,
  EXCLUDED_SELECTORS,
} from './allowlist'
import { formatViolations } from './formatViolations'

interface ScanTarget {
  pageId: string
  theme: Theme
  /** CSS selector of the area to scan: the story root or the docs container. */
  selector: string
}

const runAxe = async (page: Page, selector: string): Promise<AxeResults> => {
  let builder = new AxeBuilder({ page })
    .include(selector)
    .withTags([...AXE_TAGS])
    .disableRules(Object.keys(DISABLED_RULES))

  for (const { selector: excludedSelector } of EXCLUDED_SELECTORS) {
    builder = builder.exclude(excludedSelector)
  }
  return builder.analyze()
}

/** Scans one area of the open page and fails on any violation of any impact. */
export const expectNoViolations = async (
  page: Page,
  testInfo: TestInfo,
  { pageId, theme, selector }: ScanTarget,
): Promise<void> => {
  const results = await runAxe(page, selector)
  const { violations } = results

  if (violations.length > 0) {
    await testInfo.attach('axe-results.json', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    })
  }
  expect(violations.length, formatViolations(pageId, theme, violations)).toBe(0)
}
