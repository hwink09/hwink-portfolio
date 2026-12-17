'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet'

import { navigationItems } from './navigation-items'

export function MobileNavigation() {
  const t = useTranslations('Navigation')
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Mobile menu trigger */}
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full lg:hidden"
          aria-label={t('openMenu')}
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      {/* Glass navigation panel */}
      <SheetContent
        side="right"
        className="w-[85%] max-w-sm border-border bg-background/90 backdrop-blur-xl"
        aria-describedby={undefined}
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-xl">Hwink</SheetTitle>
        </SheetHeader>

        {/* Close the menu after selecting a section */}
        <nav className="flex flex-col gap-2 px-4">
          {navigationItems.map(({ key, href }) => (
            <SheetClose key={key} asChild>
              <a
                href={href}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold tracking-wide uppercase transition-colors hover:bg-primary/5 hover:text-primary"
              >
                {t(key)}

                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
