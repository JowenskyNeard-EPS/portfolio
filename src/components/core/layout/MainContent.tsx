import type { ReactNode } from 'react'

interface MainContentProps {
  children: ReactNode
}

export const MainContent = ({ children }: MainContentProps) => (
  <main id="main-content" tabIndex={-1}>
    {children}
  </main>
)
