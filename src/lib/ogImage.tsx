import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { createElement } from 'react'

import { personal } from '@/content/personal'
import { getAbsoluteUrl } from '@/lib/site'

const D = 'div'

const COLORS = {
  void: '#050505',
  paper: '#f5f2ed',
  signal: '#c8ff00',
  mist: '#9a9a9a',
} as const

const fontDir = path.join(process.cwd(), 'node_modules')

const loadFont = async (relativePath: string): Promise<ArrayBuffer> => {
  const filePath = path.join(fontDir, relativePath)
  const buffer = await readFile(filePath)
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  )
}

const loadOgFonts = async (): Promise<{
  display: ArrayBuffer
  mono: ArrayBuffer
}> => {
  const [display, mono] = await Promise.all([
    loadFont(
      '@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
    ),
    loadFont(
      '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
    ),
  ])

  return { display, mono }
}

const ogFontConfig = (fonts: { display: ArrayBuffer; mono: ArrayBuffer }) => [
  {
    name: 'Display',
    data: fonts.display,
    style: 'normal' as const,
    weight: 400,
  },
  {
    name: 'Mono',
    data: fonts.mono,
    style: 'normal' as const,
    weight: 400,
  },
]

interface HomeOgImageOptions {
  width: number
  height: number
}

export const createHomeOgImage = async ({
  width,
  height,
}: HomeOgImageOptions): Promise<ImageResponse> => {
  const fonts = await loadOgFonts()

  return new ImageResponse(
    createElement(
      D,
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '80px',
          backgroundColor: COLORS.void,
          color: COLORS.paper,
          fontFamily: 'Display',
        },
      },
      createElement(D, {
        style: {
          width: 120,
          height: 4,
          backgroundColor: COLORS.signal,
        },
      }),
      createElement(
        D,
        { style: { display: 'flex', flexDirection: 'column', gap: 24 } },
        createElement(
          'p',
          {
            style: {
              margin: 0,
              fontSize: 72,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
            },
          },
          personal.name,
        ),
        createElement(
          'p',
          {
            style: {
              margin: 0,
              fontFamily: 'Mono',
              fontSize: 24,
              lineHeight: 1.4,
              color: COLORS.mist,
            },
          },
          personal.tagline,
        ),
      ),
    ),
    {
      width,
      height,
      fonts: ogFontConfig(fonts),
    },
  )
}

interface ProjectOgImageOptions {
  width: number
  height: number
  title: string
  description: string
  visualSrc: string
}

export const createProjectOgImage = async ({
  width,
  height,
  title,
  description,
  visualSrc,
}: ProjectOgImageOptions): Promise<ImageResponse> => {
  const fonts = await loadOgFonts()
  const visualUrl = getAbsoluteUrl(visualSrc)

  return new ImageResponse(
    createElement(
      D,
      {
        style: {
          display: 'flex',
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.void,
          color: COLORS.paper,
          fontFamily: 'Display',
        },
      },
      createElement(
        D,
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            padding: '72px 64px',
          },
        },
        createElement(
          'p',
          {
            style: {
              margin: 0,
              fontFamily: 'Mono',
              fontSize: 18,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: COLORS.signal,
            },
          },
          personal.initials,
        ),
        createElement(
          D,
          { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
          createElement(
            'p',
            {
              style: {
                margin: 0,
                fontSize: 64,
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              },
            },
            title,
          ),
          createElement(
            'p',
            {
              style: {
                margin: 0,
                fontFamily: 'Mono',
                fontSize: 22,
                lineHeight: 1.4,
                color: COLORS.mist,
                maxWidth: 520,
              },
            },
            description,
          ),
        ),
      ),
      createElement(
        D,
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 420,
            padding: '48px',
            borderLeft: `1px solid ${COLORS.mist}`,
            backgroundColor: COLORS.ink,
          },
        },
        createElement('img', {
          src: visualUrl,
          alt: '',
          width: 320,
          height: 320,
          style: { objectFit: 'contain' },
        }),
      ),
    ),
    {
      width,
      height,
      fonts: ogFontConfig(fonts),
    },
  )
}
