import { test } from '@playwright/test'

import { getAllDocs, getAllStories, THEMES } from '../vrt/storyIndex'
import { openDocs, openStory } from '../vrt/storyPage'

import { expectNoViolations } from './scan'

const STORY_ROOT = '#storybook-root'
const DOCS_ROOT = '#storybook-docs'

for (const story of getAllStories()) {
  for (const theme of THEMES) {
    test(`story ${story.id} (${theme})`, async ({ page }, testInfo) => {
      await openStory(page, story.id, theme)
      await expectNoViolations(page, testInfo, {
        pageId: story.id,
        theme,
        selector: STORY_ROOT,
      })
    })
  }
}

for (const docs of getAllDocs()) {
  for (const theme of THEMES) {
    test(`docs ${docs.id} (${theme})`, async ({ page }, testInfo) => {
      await openDocs(page, docs.id, theme)
      await expectNoViolations(page, testInfo, {
        pageId: docs.id,
        theme,
        selector: DOCS_ROOT,
      })
    })
  }
}
