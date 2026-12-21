import Image from 'next/image'

import { LanguageToggle } from '@/components/layout/header/language-toggle'
import { ThemeToggle } from '@/components/layout/header/theme-toggle'
import { Navigation } from './navigation'
import { MobileNavigation } from './mobile-navigation'

export function Header() {
  return (
    <header className="sticky top-4 z-50">
      <div className="page-container">
        {/* Floating glass navigation bar */}
        <div className="flex min-h-16 items-center justify-between gap-2 rounded-full border bg-background/80 px-4 shadow-sm backdrop-blur-xl sm:gap-4 sm:px-6">
          {/* Theme-aware brand logo */}
          <a href="#home" className="shrink-0" aria-label="Hwink">
            <Image
              src="/brand/hwink-symbol-light.svg"
              alt="Hwink"
              width={727}
              height={377}
              className="h-9 w-auto dark:hidden"
            />

            <Image
              src="/brand/hwink-symbol-dark.svg"
              alt="Hwink"
              width={727}
              height={377}
              className="hidden h-9 w-auto dark:block"
            />
          </a>

          {/* Desktop navigation */}
          <Navigation />

          {/* Language, theme and mobile navigation controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <MobileNavigation />
          </div>
        </div>
      </div>
    </header>
  )
}
