import { siteConfig } from '@/lib/site-config'

export function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/profile/portrait-01.webp`,
    jobTitle: 'Web Developer',

    alumniOf: undefined,

    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'FPT University'
    },

    sameAs: Object.values(siteConfig.social)
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c')
      }}
    />
  )
}
