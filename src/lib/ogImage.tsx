import { ImageResponse } from 'next/og'
import { createElement } from 'react'

import { personal } from '@/content/personal'
import { getAbsoluteUrl } from '@/lib/site'
import { paletteHex } from '@/styles/tokens.generated'

const D = 'div'

const FONT_DISPLAY = 'Georgia, Times New Roman, serif'
const FONT_MONO = 'ui-monospace, Menlo, monospace'

interface HomeOgImageOptions {
  width: number
  height: number
}

export const createHomeOgImage = async ({
  width,
  height,
}: HomeOgImageOptions): Promise<ImageResponse> => {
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
          backgroundColor: paletteHex.void,
          color: paletteHex.paper,
          fontFamily: FONT_DISPLAY,
        },
      },
      createElement(D, {
        style: {
          width: 120,
          height: 4,
          backgroundColor: paletteHex.signal,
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
              fontFamily: FONT_MONO,
              fontSize: 24,
              lineHeight: 1.4,
              color: paletteHex.mist,
            },
          },
          personal.tagline,
        ),
      ),
    ),
    { width, height },
  )
}

interface ProjectOgImageOptions {
  width: number
  height: number
  title: string
  description: string
  visualSrc?: string
}

const OG_IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|svg)$/i

const isOgImageSupported = (path: string): boolean =>
  OG_IMAGE_EXTENSIONS.test(path)

export const createProjectOgImage = async ({
  width,
  height,
  title,
  description,
  visualSrc,
}: ProjectOgImageOptions): Promise<ImageResponse> => {
  const visualPanel =
    visualSrc && isOgImageSupported(visualSrc)
      ? createElement(
          D,
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 420,
              padding: '48px',
              borderLeft: `1px solid ${paletteHex.mist}`,
              backgroundColor: paletteHex.ink,
            },
          },
          createElement('img', {
            src: getAbsoluteUrl(visualSrc),
            alt: '',
            width: 320,
            height: 320,
            style: { objectFit: 'contain' },
          }),
        )
      : null

  return new ImageResponse(
    createElement(
      D,
      {
        style: {
          display: 'flex',
          width: '100%',
          height: '100%',
          backgroundColor: paletteHex.void,
          color: paletteHex.paper,
          fontFamily: FONT_DISPLAY,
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
              fontFamily: FONT_MONO,
              fontSize: 18,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: paletteHex.signal,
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
                fontFamily: FONT_MONO,
                fontSize: 22,
                lineHeight: 1.4,
                color: paletteHex.mist,
                maxWidth: 520,
              },
            },
            description,
          ),
        ),
      ),
      visualPanel,
    ),
    { width, height },
  )
}
