import { create } from 'storybook/theming'

import type { ThemeName } from '@/styles/tokenModel.generated'

import { getRoleHex } from './roleHex'

/** Docs chrome (tables, prose, canvas blocks) takes its colors from the generated token model. */
export const createDocsTheme = (theme: ThemeName) => {
  const surface = getRoleHex(theme, 'surface')
  const raised = getRoleHex(theme, 'surface-raised')
  const onSurface = getRoleHex(theme, 'on-surface')
  const muted = getRoleHex(theme, 'on-surface-muted')
  const border = getRoleHex(theme, 'border')
  const accent = getRoleHex(theme, 'accent')

  return create({
    base: theme,
    colorPrimary: accent,
    colorSecondary: accent,
    appBg: surface,
    appContentBg: surface,
    appPreviewBg: surface,
    appHoverBg: raised,
    appBorderColor: border,
    textColor: onSurface,
    textInverseColor: surface,
    textMutedColor: muted,
    barBg: raised,
    barTextColor: muted,
    barHoverColor: accent,
    barSelectedColor: accent,
    buttonBg: raised,
    buttonBorder: border,
    inputBg: raised,
    inputBorder: border,
    inputTextColor: onSurface,
  })
}
