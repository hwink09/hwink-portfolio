'use client'

import { motion } from 'motion/react'
import { useTranslations } from 'next-intl'

import { useActiveSection } from '@/hooks/use-active-section'
import { cn } from '@/lib/utils'

import { navigationItems } from './navigation-items'

export function Navigation() {
  const t = useTranslations('Navigation')
  const active = useActiveSection()

  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {navigationItems.map(({ key, href }) => (
        <a
          key={key}
          href={href}
          aria-current={active === key ? 'location' : undefined}
          className={cn(
            'relative isolate rounded-full px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 motion-reduce:transition-none',
            active === key ? 'text-primary' : 'text-muted-foreground hover:text-primary'
          )}
        >
          {/* Sliding glass indicator */}
          {active === key && (
            <motion.span
              layoutId="navigation-active"
              className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-primary/15 bg-primary/5 backdrop-blur-md"
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 30
              }}
            />
          )}

          {t(key)}
        </a>
      ))}
    </nav>
  )
}
