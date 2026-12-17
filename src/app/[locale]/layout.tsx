import type { Metadata } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'

import { MouseSpotlight } from '@/components/effects/mouse-spotlight'
import { Header } from '@/components/layout/header/header'
import { Footer } from '@/components/layout/footer/footer'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { MotionProvider } from '@/components/providers/motion-provider'
import { StructuredData } from '@/components/shared/structured-data'
import { routing } from '@/i18n/routing'
import { siteConfig } from '@/lib/site-config'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import '../globals.css'

// Body text and user interface
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'vietnamese'],
  display: 'swap'
})

// Code and technical content
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  preload: false
})

// Headings and display typography
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin', 'vietnamese'],
  display: 'swap'
})

// Pre-render pages for all supported locales
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// Generate localized SEO and social sharing metadata
export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const t = await getTranslations({
    locale,
    namespace: 'Metadata'
  })

  return {
    metadataBase: new URL(siteConfig.url),

    // Basic metadata
    title: t('title'),
    description: t('description'),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,

    // Canonical URL and language alternatives
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        vi: '/vi',
        'x-default': '/en'
      }
    },

    // Open Graph metadata
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      alternateLocale: locale === 'vi' ? ['en_US'] : ['vi_VN'],
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Hwink — Web Developer Portfolio'
        }
      ]
    },

    // Twitter / X Card metadata
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/images/og-image.jpg']
    },

    // Google Search Console ownership verification
    verification: {
      google: 'LhU9OPOcRNrtmFhuORygFRfwwi9BQ6Q-nJVMr62EW7k'
    }
  }
}

// Localized root layout
export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params

  // Reject unsupported locales
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* Structured data for search engines */}
        <StructuredData />

        {/* Global application providers */}
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <MotionProvider>
              <MouseSpotlight />

              {/* Main application layout */}
              <div className="relative z-10 flex min-h-screen flex-col">
                <Header />

                {children}

                <Footer />
              </div>
            </MotionProvider>
          </ThemeProvider>
        </NextIntlClientProvider>

        {/* Production analytics and performance monitoring */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
