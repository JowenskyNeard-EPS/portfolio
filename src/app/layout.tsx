import type { ReactNode } from 'react'

import { CursorTrail } from '@/components/core/cursor/CursorTrail'
import { ConsoleMessage } from '@/components/core/easter-eggs/ConsoleMessage'
import { JsonLd } from '@/components/core/JsonLd'
import { SiteFooter } from '@/components/core/layout/SiteFooter'
import { SkipLink } from '@/components/core/layout/SkipLink'
import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'
import { fontVariables } from '@/lib/fonts'

import './globals.css'

export { baseMetadata as metadata } from '@/lib/metadata'

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="type-body">
        <JsonLd />
        <SkipLink />
        <ReducedMotionProvider>
          <ConsoleMessage />
          <CursorTrail />
          {children}
          <SiteFooter />
        </ReducedMotionProvider>
      </body>
    </html>
  )
}
