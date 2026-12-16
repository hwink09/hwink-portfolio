'use client'

import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'
import { getPathname, usePathname } from '@/i18n/navigation'

export function LanguageToggle() {
  const locale = useLocale()
  const pathname = usePathname()

  function changeLocale(nextLocale: 'en' | 'vi') {
    if (locale === nextLocale) return

    const href = getPathname({
      locale: nextLocale,
      href: pathname
    })

    window.location.replace(href + window.location.search + window.location.hash)
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        variant={locale === 'en' ? 'default' : 'ghost'}
        size="sm"
        aria-pressed={locale === 'en'}
        onClick={() => changeLocale('en')}
      >
        EN
      </Button>

      <Button
        variant={locale === 'vi' ? 'default' : 'ghost'}
        size="sm"
        aria-pressed={locale === 'vi'}
        onClick={() => changeLocale('vi')}
      >
        VI
      </Button>
    </div>
  )
}
