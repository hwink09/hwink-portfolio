import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

export function AboutCard({ className, children, ...props }: ComponentProps<'article'>) {
  return (
    <article
      className={cn(
        'relative flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 text-card-foreground sm:p-8',
        className
      )}
      {...props}
    >
      {children}
    </article>
  )
}
