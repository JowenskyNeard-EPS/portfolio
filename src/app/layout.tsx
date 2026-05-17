import type { Metadata } from 'next'
import type { ReactNode } from 'react'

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
      <body>{children}</body>
    </html>
  )
}
