// Lucian UX/UI Prompt #418 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#418
import Image from 'next/image'
import { Heart, Mail, MapPin } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { SocialLinks } from '@/components/shared/social-links'

import { navigationItems } from '../header/navigation-items'
import styles from './footer.module.css'

const email = 'hwink.dev@gmail.com'

export async function Footer() {
  const t = await getTranslations('Footer')
  const tNav = await getTranslations('Navigation')
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <div className="page-container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-6 sm:pt-8">
          <a href="#home" aria-label="Hwink" className={styles.logo}>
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

          <div className={styles.social}>
            <SocialLinks />
          </div>
        </div>

        <div className="grid gap-7 py-7 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_1fr] lg:gap-12 lg:py-9">
          <div className="min-w-0 space-y-3 sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-lg font-semibold tracking-tight">{t('role')}</p>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t('description')}
            </p>
          </div>

          {/* Quick navigation */}
          <nav aria-label={t('navigation')}>
            <h2 className="mb-3 font-heading text-base font-semibold tracking-tight">
              {t('navigation')}
            </h2>

            <ul className="grid gap-2">
              {navigationItems.map(({ key, href }) => (
                <li key={key}>
                  <a href={href} className={styles.link}>
                    <span>{tNav(key)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact information */}
          <div className="min-w-0">
            <h2 className="mb-3 font-heading text-base font-semibold tracking-tight">
              {t('contact')}
            </h2>

            <div className="flex flex-col items-start gap-3">
              <a href={`mailto:${email}`} className={styles.link}>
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
        <div className="flex flex-col items-start justify-between gap-2 pb-4 sm:flex-row sm:items-center">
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
