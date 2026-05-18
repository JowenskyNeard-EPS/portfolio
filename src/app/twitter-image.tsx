import { createHomeOgImage } from '@/lib/ogImage'

export const runtime = 'nodejs'
export const alt = 'Portfolio Twitter card image'
export const size = { width: 1200, height: 600 }
export const contentType = 'image/png'

export default async function TwitterImage() {
  return createHomeOgImage({ width: 1200, height: 600 })
}
