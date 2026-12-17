import Image from 'next/image'
import { Heart, Mail, MapPin } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { SocialLinks } from '@/components/shared/social-links'

// Footer navigation anchors
const navigationItems = ['home', 'about', 'skills', 'projects', 'contact'] as const

const email = 'hwink.dev@gmail.com'

export async function Footer() {
  const t = await getTranslations('Footer')
  const tNav = await getTranslations('Navigation')
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t bg-muted/20">
      <div className="page-container">
        {/* Main footer content */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_1fr] lg:gap-16 lg:py-16">
          {/* Brand identity */}
          <div className="flex flex-col items-start gap-4 sm:col-span-2 lg:col-span-1">
            <a href="#home" aria-label="Hwink">
              <Image
                src="/brand/hwink-symbol-light.svg"
                alt="Hwink"
                width={727}
                height={377}
                className="h-12 w-auto dark:hidden"
              />

              <Image
                src="/brand/hwink-symbol-dark.svg"
                alt="Hwink"
                width={727}
                height={377}
                className="hidden h-12 w-auto dark:block"
              />
            </a>

            <p className="font-heading text-lg font-semibold">{t('role')}</p>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t('description')}
            </p>

            <SocialLinks />
          </div>

          {/* Quick navigation */}
          <nav aria-label={t('navigation')}>
            <h2 className="mb-5 font-heading text-base font-semibold">{t('navigation')}</h2>

            <ul className="flex flex-col gap-3">
              {navigationItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {tNav(item)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact information */}
          <div>
            <h2 className="mb-5 font-heading text-base font-semibold">{t('contact')}</h2>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />

                <span className="break-all">{email}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />

                <span>{t('location')}</span>
              </div>

              {/* Career availability */}
              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-500" />

                {t('availability')}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright and personal signature */}
        <div className="flex flex-col items-center justify-between gap-3 border-t py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {year} Hwink. {t('copyright')}
          </p>

          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {t('signature')}

            <Heart className="size-3.5 fill-rose-500 text-rose-500" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}
