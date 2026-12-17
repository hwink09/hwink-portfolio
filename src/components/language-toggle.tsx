'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocale } from 'next-intl'

import { getPathname, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

const locales = ['en', 'vi'] as const

type Locale = (typeof locales)[number]

export function LanguageToggle() {
  const locale = useLocale()
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()

  const [activeLocale, setActiveLocale] = useState(locale)
  const [isChanging, setIsChanging] = useState(false)

  function changeLocale(nextLocale: Locale) {
    if (locale === nextLocale || isChanging) return

    setIsChanging(true)
    setActiveLocale(nextLocale)

    const href = getPathname({
      locale: nextLocale,
      href: pathname
    })

    // Allow the sliding animation to finish before navigation
    window.setTimeout(
      () => {
        window.location.replace(href + window.location.search + window.location.hash)
      },
      reducedMotion ? 0 : 250
    )
  }

  return (
    <div className="flex items-center rounded-full border bg-muted p-1">
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          disabled={isChanging}
          aria-pressed={activeLocale === item}
          onClick={() => changeLocale(item)}
          className={cn(
            'relative isolate rounded-full px-3 py-1.5 text-xs font-semibold uppercase transition-colors',
            activeLocale === item
              ? 'text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {/* Shared sliding language indicator */}
          {activeLocale === item && (
            <motion.span
              layoutId="language-active"
              className="absolute inset-0 -z-10 rounded-full bg-primary"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            />
          )}

          {item}
        </button>
      ))}
    </div>
  )
}
