export interface YearbookMark {
  text: string
  /** Illuminated fraction 0..1, treated as waxing. */
  moonPhase?: number
  isCurrent?: boolean
}

export interface YearbookSpread {
  id: string
  chapter: string
  /** Company name: the left-page mark, the heading prefix and the live region. */
  title: string
  years: string
  role: string
  highlights: string[]
  stack: string[]
  superlative?: string
  mark: YearbookMark
}
