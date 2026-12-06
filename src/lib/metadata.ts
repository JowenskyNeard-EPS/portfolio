import type { Metadata } from 'next'

import { personal } from '@/content/personal'
import { getSiteUrl } from '@/lib/site'

const SITE_TITLE = personal.name

export const baseMetadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s — ${personal.name}`,
  },
  description: personal.description,
  keywords: ['full-stack engineer', 'frontend', 'portfolio'],
  authors: [{ name: personal.name }],
  creator: personal.name,
  metadataBase: getSiteUrl(),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: personal.name,
    title: SITE_TITLE,
    description: personal.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: personal.description,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
}
