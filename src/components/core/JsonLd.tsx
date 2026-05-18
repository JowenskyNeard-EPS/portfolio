import { personal } from '@/content/personal'
import { getSiteUrl } from '@/lib/site'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personal.name,
  url: getSiteUrl().toString(),
  jobTitle: personal.title,
  sameAs: [personal.github, personal.linkedin],
}

export const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(personSchema),
    }}
  />
)
