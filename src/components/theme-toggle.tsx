'use client'

import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Switch } from '@/components/ui/switch'

// Prevent hydration mismatch when reading the stored theme
const subscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <div className="flex items-center gap-2">
      <Sun
        aria-hidden="true"
        className="size-4 text-muted-foreground transition-colors duration-300 dark:text-muted-foreground/50"
      />

      <Switch
        checked={isDark}
        disabled={!mounted}
        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
        aria-label="Dark mode"
        className="cursor-pointer"
      />

      <Moon
        aria-hidden="true"
        className="size-4 text-muted-foreground/50 transition-colors duration-300 dark:text-primary"
      />
    </div>
  )
}
