import type { Metadata } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'

import { MouseSpotlight } from '@/components/effects/mouse-spotlight'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { MotionProvider } from '@/components/providers/motion-provider'
import { routing } from '@/i18n/routing'

import '../globals.css'
import { Header } from '@/components/layout/header/header'
import { Footer } from '@/components/layout/footer/footer'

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

// Default page metadata
export const metadata: Metadata = {
  title: 'Hwink Portfolio',
  description: 'Personal developer portfolio of Hwink'
}

// Pre-render pages for all supported locales
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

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
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <MotionProvider>
              <MouseSpotlight />

              <div className="relative z-10 flex min-h-screen flex-col">
                <Header />

                {children}

                <Footer />
              </div>
            </MotionProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
