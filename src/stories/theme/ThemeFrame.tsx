import type { ReactNode } from 'react'

import type { ThemeName } from '@/styles/tokenModel.generated'

import styles from './ThemeFrame.module.css'
import { useDocumentTheme } from './useDocumentTheme'

interface ThemeFrameProps {
  theme: ThemeName
  children: ReactNode
}

export const ThemeFrame = ({ theme, children }: ThemeFrameProps) => {
  useDocumentTheme(theme)

  return (
    <div data-theme={theme} className={styles.frame}>
      {children}
    </div>
  )
}
