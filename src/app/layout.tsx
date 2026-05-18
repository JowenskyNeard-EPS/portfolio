import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'

import { PageTransition } from '@/components/core/PageTransition'
import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'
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
              <PageTransition>{children}</PageTransition>
              <Cursor />
            </SmoothScroll>
          </CursorProvider>
        </ReducedMotionProvider>
      </body>
    </html>
  )
}
