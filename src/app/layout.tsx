import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'

import { EasterEggs } from '@/components/core/EasterEggs'
import { PageTransition } from '@/components/core/PageTransition'
import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'
import { SoundProvider } from '@/components/core/SoundProvider'
import { SoundToggle } from '@/components/core/SoundToggle'
import { SmoothScroll } from '@/components/core/SmoothScroll'
import { CursorProvider } from '@/components/core/CursorProvider'
import { fontVariables } from '@/lib/fonts'

import './globals.css'

const Cursor = dynamic(
  () =>
    import('@/components/core/Cursor').then((module) => ({
      default: module.Cursor,
    })),
  { ssr: false },
)

export const metadata: Metadata = {
  title: 'Portfolio',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="type-body">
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
