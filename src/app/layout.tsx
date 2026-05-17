import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'
import { SmoothScroll } from '@/components/core/SmoothScroll'
import { fontVariables } from '@/lib/fonts'

import './globals.css'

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
          <SmoothScroll>{children}</SmoothScroll>
        </ReducedMotionProvider>
      </body>
    </html>
  )
}
