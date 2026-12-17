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
import { useActiveSection } from '@/hooks/use-active-section'
import { cn } from '@/lib/utils'

import { navigationItems } from './navigation-items'

export function MobileNavigation() {
  const t = useTranslations('Navigation')
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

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
          <Menu className="size-5" aria-hidden="true" />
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

        {/* Section navigation with active state */}
        <nav className="flex flex-col gap-2 px-4">
          {navigationItems.map(({ key, href }) => (
            <SheetClose key={key} asChild>
              <a
                href={href}
                aria-current={active === key ? 'location' : undefined}
                className={cn(
                  'flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm font-semibold tracking-wide uppercase transition-colors motion-reduce:transition-none',
                  active === key
                    ? 'border-primary/15 bg-primary/5 text-primary'
                    : 'text-muted-foreground hover:bg-primary/5 hover:text-primary'
                )}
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
