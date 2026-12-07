import { expect, test } from '@playwright/test'

import { getVrtStories, THEMES } from './storyIndex'
import { openStory } from './storyPage'

/** The token gallery is a whole page of tables, so it is photographed in full. */
const FULL_PAGE_STORY_IDS = new Set(['design-system-tokens--all'])

for (const story of getVrtStories()) {
  for (const theme of THEMES) {
    test(`${story.id} (${theme})`, async ({ page }) => {
      const root = await openStory(page, story.id, theme)
      const snapshotName = [theme, 'stories', `${story.id}.png`]

      if (FULL_PAGE_STORY_IDS.has(story.id)) {
        await expect(page).toHaveScreenshot(snapshotName, { fullPage: true })
        return
      }
      await expect(root).toHaveScreenshot(snapshotName)
    })
  }
}
