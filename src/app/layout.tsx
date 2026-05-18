import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'

import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'
import { SoundProvider } from '@/components/core/sound/SoundProvider'
import { SoundToggle } from '@/components/core/sound/SoundToggle'
import { SmoothScroll } from '@/components/core/SmoothScroll'
import { CursorProvider } from '@/components/core/cursor/CursorProvider'
import { fontVariables } from '@/lib/fonts'

import './globals.css'

const Cursor = dynamic(
  () =>
    import('@/components/core/cursor/Cursor').then((module) => ({
      default: module.Cursor,
    })),
  { ssr: false },
)

import { JsonLd } from '@/components/core/JsonLd'
import { PageTransition } from '@/components/core/transition/PageTransition'
import { SkipLink } from '@/components/core/layout/SkipLink'

const EasterEggs = dynamic(
  () =>
    import('@/components/core/easter-eggs/EasterEggs').then((mod) => ({
      default: mod.EasterEggs,
    })),
  { ssr: false },
)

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
          <CursorProvider>
            <SmoothScroll>
              <SoundProvider>
                <EasterEggs />
                <PageTransition>{children}</PageTransition>
                <SoundToggle />
              </SoundProvider>
              <Cursor />
            </SmoothScroll>
          </CursorProvider>
        </ReducedMotionProvider>
      </body>
    </html>
  )
}
