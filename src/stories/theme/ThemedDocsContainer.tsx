import { useEffect, useState, type ComponentProps } from 'react'

import { DocsContainer } from '@storybook/addon-docs/blocks'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'

import type { ThemeName } from '@/styles/tokenModel.generated'

import { createDocsTheme } from './storybookTheme'
import {
  DEFAULT_THEME,
  readThemeFromSearch,
  resolveTheme,
  THEME_GLOBAL_NAME,
} from './themes'
import { useDocumentTheme } from './useDocumentTheme'

interface GlobalsUpdatedPayload {
  globals: Record<string, unknown>
}

const readInitialTheme = (): ThemeName => {
  const { dataset } = document.documentElement
  if (dataset.theme !== undefined) {
    return resolveTheme(dataset.theme)
  }
  return readThemeFromSearch(window.location.search) ?? DEFAULT_THEME
}

export const ThemedDocsContainer = ({
  children,
  context,
}: ComponentProps<typeof DocsContainer>) => {
  const [theme, setTheme] = useState<ThemeName>(readInitialTheme)
  useDocumentTheme(theme)

  useEffect(() => {
    const handleGlobalsUpdated = ({ globals }: GlobalsUpdatedPayload) =>
      setTheme(resolveTheme(globals[THEME_GLOBAL_NAME]))

    context.channel.on(GLOBALS_UPDATED, handleGlobalsUpdated)
    return () => context.channel.off(GLOBALS_UPDATED, handleGlobalsUpdated)
  }, [context.channel])

  return (
    <DocsContainer context={context} theme={createDocsTheme(theme)}>
      {children}
    </DocsContainer>
  )
}
