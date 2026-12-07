import { readFileSync } from 'node:fs'
import path from 'node:path'

export const THEMES = ['dark', 'light'] as const

export type Theme = (typeof THEMES)[number]

export const NO_VRT_TAG = 'no-vrt'

interface IndexEntry {
  id: string
  type: 'story' | 'docs'
  title: string
  name: string
  tags?: string[]
}

interface StorybookIndex {
  v: number
  entries: Record<string, IndexEntry>
}

export interface StoryEntry {
  id: string
  title: string
  name: string
  tags: string[]
}

const INDEX_PATH = path.resolve('storybook-static', 'index.json')

const readIndex = (): StorybookIndex => {
  const raw = readFileSync(INDEX_PATH, 'utf8')
  return JSON.parse(raw) as StorybookIndex
}

const readEntries = (type: IndexEntry['type']): StoryEntry[] =>
  Object.values(readIndex().entries)
    .filter((entry) => entry.type === type)
    .map(({ id, title, name, tags = [] }) => ({ id, title, name, tags }))
    .sort((first, second) => first.id.localeCompare(second.id))

/** Every story in the built Storybook. Docs pages are not stories. */
export const getAllStories = (): StoryEntry[] => readEntries('story')

/** Every docs page: the Overview MDX and each autodocs page. */
export const getAllDocs = (): StoryEntry[] => readEntries('docs')

/** Stories that take part in visual regression. Opt out with the `no-vrt` tag. */
export const getVrtStories = (): StoryEntry[] =>
  getAllStories().filter((story) => !story.tags.includes(NO_VRT_TAG))

/** Looks a story up by its title and name so specs do not hard-code ids. */
export const findStory = (title: string, name: string): StoryEntry => {
  const story = getAllStories().find(
    (candidate) => candidate.title === title && candidate.name === name,
  )
  if (story === undefined) {
    throw new Error(`Story not found in index.json: ${title} / ${name}`)
  }
  return story
}

export const buildStoryUrl = (id: string, theme: Theme): string =>
  `/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`

export const buildDocsUrl = (id: string, theme: Theme): string =>
  `/iframe.html?id=${id}&viewMode=docs&globals=theme:${theme}`
