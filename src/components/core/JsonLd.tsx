import { personal } from '@/content/personal'
import { getSiteOrigin } from '@/lib/site'

const siteUrl = getSiteOrigin()
const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`
const profileId = `${siteUrl}/#profile`

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: personal.name,
      url: siteUrl,
      jobTitle: personal.title,
      sameAs: [personal.github, personal.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: personal.name,
      alternateName: ['jowensky', personal.domain],
      url: siteUrl,
      publisher: { '@id': personId },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfilePage',
      '@id': profileId,
      url: siteUrl,
      name: personal.name,
      mainEntity: { '@id': personId },
      isPartOf: { '@id': websiteId },
    },
  ],
}

const serializedStructuredData = JSON.stringify(structuredData).replace(
  /</g,
  '\\u003c',
)

export const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
  />
)
