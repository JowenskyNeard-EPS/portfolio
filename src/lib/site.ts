import { personal } from '@/content/personal'

export const getSiteUrl = (): URL => new URL(`https://${personal.domain}`)

export const getSiteOrigin = (): string => getSiteUrl().origin

export const getAbsoluteUrl = (path: string): string => {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return new URL(normalized, getSiteUrl()).toString()
}
