import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${siteConfig.url}/${locale}`,
    alternates: {
      languages: {
        en: `${siteConfig.url}/en`,
        vi: `${siteConfig.url}/vi`
      }
    }
  }))
}
