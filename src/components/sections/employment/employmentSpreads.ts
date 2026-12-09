import 'server-only'

import { employment } from '@/content/employment'
import type { YearbookSpread } from '@/types/yearbook'

const formatYearRange = (
  startYear: string,
  endYear: string | 'Present',
): string => `${startYear} → ${endYear}`

const formatChapter = (index: number): string =>
  `CHAPTER ${String(index + 1).padStart(2, '0')}`

export const createEmploymentSpreads = (): YearbookSpread[] => {
  return employment.map((entry, index) => ({
    id: entry.id,
    chapter: formatChapter(index),
    title: entry.company,
    years: formatYearRange(entry.startYear, entry.endYear),
    role: entry.role,
    highlights: entry.highlights,
    stack: entry.stack,
    superlative: entry.superlative,
    mark: {
      text: entry.company,
      moonPhase: entry.moonPhase,
      isCurrent: entry.isCurrent,
    },
  }))
}
