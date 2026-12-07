import { expect, test, type Locator, type Page } from '@playwright/test'

import { findStory, THEMES } from './storyIndex'
import { openStory } from './storyPage'

interface InteractionCase {
  name: string
  storyTitle: string
  storyName: string
  perform: (page: Page, root: Locator) => Promise<void>
}

const pressTab = async (page: Page, times: number): Promise<void> => {
  for (let i = 0; i < times; i += 1) {
    await page.keyboard.press('Tab')
  }
}

const expectFocusVisible = async (target: Locator): Promise<void> => {
  await expect(target).toBeFocused()
  await expect(target).toHaveCSS('outline-style', 'solid')
}

const INTERACTION_CASES: InteractionCase[] = [
  {
    name: 'button-solid-hover',
    storyTitle: 'UI/Button',
    storyName: 'Variants',
    perform: async (_page, root) => {
      await root.getByRole('button', { name: 'Solid' }).hover()
    },
  },
  {
    name: 'button-outline-hover',
    storyTitle: 'UI/Button',
    storyName: 'Variants',
    perform: async (_page, root) => {
      await root.getByRole('button', { name: 'Outline' }).hover()
    },
  },
  {
    name: 'button-solid-focus',
    storyTitle: 'UI/Button',
    storyName: 'Variants',
    perform: async (page, root) => {
      await pressTab(page, 1)
      await expectFocusVisible(root.getByRole('button', { name: 'Solid' }))
    },
  },
  {
    name: 'button-outline-focus',
    storyTitle: 'UI/Button',
    storyName: 'Variants',
    perform: async (page, root) => {
      await pressTab(page, 2)
      await expectFocusVisible(root.getByRole('button', { name: 'Outline' }))
    },
  },
  {
    name: 'link-internal-hover',
    storyTitle: 'UI/Link',
    storyName: 'Internal',
    perform: async (_page, root) => {
      await root.getByRole('link').hover()
    },
  },
  {
    name: 'link-internal-focus',
    storyTitle: 'UI/Link',
    storyName: 'Internal',
    perform: async (page, root) => {
      await pressTab(page, 1)
      await expectFocusVisible(root.getByRole('link'))
    },
  },
  {
    name: 'link-external-hover',
    storyTitle: 'UI/Link',
    storyName: 'External',
    perform: async (_page, root) => {
      await root.getByRole('link').hover()
    },
  },
  {
    name: 'link-external-focus',
    storyTitle: 'UI/Link',
    storyName: 'External',
    perform: async (page, root) => {
      await pressTab(page, 1)
      await expectFocusVisible(root.getByRole('link'))
    },
  },
  {
    name: 'tag-hover',
    storyTitle: 'UI/Tag',
    storyName: 'Default',
    perform: async (_page, root) => {
      await root.getByText('Tag', { exact: true }).hover()
    },
  },
  {
    name: 'disclosure-focus',
    storyTitle: 'UI/Disclosure',
    storyName: 'Default',
    perform: async (page, root) => {
      await pressTab(page, 1)
      await expectFocusVisible(root.getByRole('button', { name: 'Details' }))
    },
  },
  {
    name: 'disclosure-expanded',
    storyTitle: 'UI/Disclosure',
    storyName: 'Default',
    perform: async (_page, root) => {
      const trigger = root.getByRole('button', { name: 'Details' })
      await trigger.click()
      await expect(trigger).toHaveAttribute('aria-expanded', 'true')
      await expect(root.getByRole('region', { name: 'Details' })).toBeVisible()
    },
  },
]

for (const interactionCase of INTERACTION_CASES) {
  const story = findStory(interactionCase.storyTitle, interactionCase.storyName)

  for (const theme of THEMES) {
    test(`${interactionCase.name} (${theme})`, async ({ page }) => {
      const root = await openStory(page, story.id, theme)
      await interactionCase.perform(page, root)
      await expect(root).toHaveScreenshot([
        theme,
        'interactions',
        `${interactionCase.name}.png`,
      ])
    })
  }
}
