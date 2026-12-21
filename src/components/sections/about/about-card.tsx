// Lucian UX/UI Prompt #420 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#420
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import styles from './about-card.module.css'

type AboutCardProps = {
  icon: LucideIcon
  title: string
  children: ReactNode
  className?: string
}

export function AboutCard({ icon: Icon, title, children, className }: AboutCardProps) {
  return (
    <article
      className={cn(
        styles.card,
        'relative flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 text-card-foreground sm:p-8',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className={styles.icon} aria-hidden="true">
          <Icon />
        </span>
        <h3 className="min-w-0 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h3>
      </div>
      {children}
    </article>
  )
}
