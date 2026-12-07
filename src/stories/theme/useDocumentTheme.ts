import { useEffect } from 'react'

import type { ThemeName } from '@/styles/tokenModel.generated'

/** Mirrors the active theme onto the preview iframe root so page chrome, docs and stories agree. */
export const useDocumentTheme = (theme: ThemeName): void => {
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
}
