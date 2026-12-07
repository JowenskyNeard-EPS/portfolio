import type { ThemeName } from '@/styles/tokenModel.generated'

export const THEME_GLOBAL_NAME = 'theme'
export const DEFAULT_THEME: ThemeName = 'dark'

export const THEME_OPTIONS: readonly { value: ThemeName; title: string }[] = [
  { value: 'dark', title: 'Dark' },
  { value: 'light', title: 'Light' },
]

export const resolveTheme = (value: unknown): ThemeName =>
  value === 'dark' || value === 'light' ? value : DEFAULT_THEME

const GLOBALS_QUERY_KEY = 'globals'

/** The manager passes globals to the preview iframe as `globals=theme:light;other:value`. */
export const readThemeFromSearch = (search: string): ThemeName | undefined => {
  const globals = new URLSearchParams(search).get(GLOBALS_QUERY_KEY) ?? ''
  const prefix = `${THEME_GLOBAL_NAME}:`
  const entry = globals.split(';').find((item) => item.startsWith(prefix))
  return entry === undefined ? undefined : resolveTheme(entry.slice(prefix.length))
}
