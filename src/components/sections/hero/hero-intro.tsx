// Lucian UX/UI Prompt #256 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#256
'use client'

import { createContext, useEffect, useState, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'

import styles from './hero-intro.module.css'

export const HeroIntroRunning = createContext(false)

export function HeroIntro({ children, name }: { children: ReactNode; name: string }) {
  const t = useTranslations('Hero')
  const [progress, setProgress] = useState<number>()
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timeout: number
    let progress = 0
    const started = performance.now()

    function step() {
      if (preference.matches) {
        setDone(true)
        return
      }

      progress = Math.min(
        100,
        performance.now() - started >= 3500
          ? 100
          : progress +
              (Math.random() < 0.18 ? 0 : 2 + Math.floor(Math.random() * (progress > 80 ? 4 : 9)))
      )
      setProgress(progress)

      if (progress < 100) {
        timeout = window.setTimeout(step, Math.random() < 0.12 ? 260 : 45)
      } else {
        timeout = window.setTimeout(() => {
          setOpen(true)
          timeout = window.setTimeout(() => setDone(true), 1450)
        }, 300)
      }
    }

    function stopForReducedMotion() {
      if (preference.matches) setDone(true)
    }

    preference.addEventListener('change', stopForReducedMotion)
    timeout = window.setTimeout(step, 0)
    return () => {
      window.clearTimeout(timeout)
      preference.removeEventListener('change', stopForReducedMotion)
    }
  }, [done])

  const showing = progress !== undefined && !done

  return (
    <div
      className={styles.intro}
      data-intro={showing ? (open ? 'open' : 'loading') : undefined}
      onFocusCapture={() => setDone(true)}
    >
      <HeroIntroRunning.Provider value={!done}>{children}</HeroIntroRunning.Provider>
      {showing && (
        <div
          className={styles.overlay}
          role={open ? undefined : 'progressbar'}
          aria-hidden={open || undefined}
          aria-label={t('intro.loading')}
          aria-valuenow={progress}
        >
          <div className={styles.top} />
          <div className={styles.bottom} />
          <span className={styles.name}>{name}</span>
          <div className={styles.counter}>
            <small>{t('intro.loading')}</small>
            <div className={styles.number}>
              {progress}
              <span>%</span>
            </div>
            <div className={styles.track}>
              <div className={styles.bar} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
