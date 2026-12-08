import type { ReactNode } from 'react'

export interface YearbookSpread {
  id: string
  chapter: string
  title: string
  years: string
  role: string
  summary: string
  highlights: string[]
  superlative?: string
  art: ReactNode
}
