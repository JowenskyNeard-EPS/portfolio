import type { ReactNode } from 'react'

import { CursorTrail } from '@/components/core/cursor/CursorTrail'
import { ConsoleMessage } from '@/components/core/easter-eggs/ConsoleMessage'
import { JsonLd } from '@/components/core/JsonLd'
import { LogoMark } from '@/components/core/layout/LogoMark'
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
          <LogoMark />
          <ConsoleMessage />
          <CursorTrail />
          {children}
        </ReducedMotionProvider>
      </body>
    </html>
  )
}
