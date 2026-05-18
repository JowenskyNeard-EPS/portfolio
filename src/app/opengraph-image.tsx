import { createHomeOgImage } from '@/lib/ogImage'

export const runtime = 'nodejs'
export const alt = 'Portfolio open graph image'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  return createHomeOgImage({ width: 1200, height: 630 })
}
