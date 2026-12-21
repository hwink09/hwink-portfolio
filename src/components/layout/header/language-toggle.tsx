// Lucian UX/UI Prompt #448 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#448
'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

import { getPathname, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

import styles from './language-toggle.module.css'

const names = { vi: 'Tiếng Việt', en: 'English' }
const { locales } = routing
type Locale = (typeof locales)[number]

export function LanguageToggle() {
  const locale = useLocale()
  const t = useTranslations('Navigation')
  const pathname = usePathname()
  const listId = useId()
  const clipId = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const timer = useRef<number>(undefined)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Locale>()

  useEffect(() => {
    if (!open) return
    list.current?.focus({ preventScroll: true })

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function openList() {
    if (selected) return
    setActive(locales.findIndex((item) => item === locale))
    setOpen(true)
  }

  function closeList() {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  function select(nextLocale: Locale) {
    closeList()
    if (nextLocale === locale || selected) return

    const href = getPathname({ locale: nextLocale, href: pathname })
    const destination = href + window.location.search + window.location.hash
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.location.replace(destination)
      return
    }

    setSelected(nextLocale)
    timer.current = window.setTimeout(() => window.location.replace(destination), 900)
  }

  function handleListKey(event: KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        const step = event.key === 'ArrowDown' ? 1 : -1
        setActive((index) => (index + step + locales.length) % locales.length)
        break
      }
      case 'Home':
      case 'End':
        event.preventDefault()
        setActive(event.key === 'Home' ? 0 : locales.length - 1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        select(locales[active])
        break
      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        closeList()
        break
    }
  }

  return (
    <div
      ref={root}
      className={styles.picker}
      data-open={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.button}
        aria-label={`${t('language')}: ${(selected ?? locale).toUpperCase()}`}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-expanded={open}
        aria-disabled={selected ? true : undefined}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openList()
          }
        }}
      >
        <span className={styles.globe} data-spin={!!selected} aria-hidden="true">
          <svg viewBox="0 0 22 22">
            <defs>
              <clipPath id={clipId}>
                <circle cx="11" cy="11" r="8.6" />
              </clipPath>
            </defs>
            <circle cx="11" cy="11" r="8.6" />
            <g clipPath={`url(#${clipId})`}>
              <g className={styles.meridians}>
                <path d="M-13 2.4c-4.2 2.6-4.2 14.6 0 17.2M-13 2.4c4.2 2.6 4.2 14.6 0 17.2M-5 2.4c-4.2 2.6-4.2 14.6 0 17.2M-5 2.4c4.2 2.6 4.2 14.6 0 17.2M3 2.4c-4.2 2.6-4.2 14.6 0 17.2M3 2.4c4.2 2.6 4.2 14.6 0 17.2M11 2.4c-4.2 2.6-4.2 14.6 0 17.2M11 2.4c4.2 2.6 4.2 14.6 0 17.2M19 2.4c-4.2 2.6-4.2 14.6 0 17.2M19 2.4c4.2 2.6 4.2 14.6 0 17.2M27 2.4c-4.2 2.6-4.2 14.6 0 17.2M27 2.4c4.2 2.6 4.2 14.6 0 17.2" />
              </g>
              <path d="M2.6 8.2h16.8M2.6 13.8h16.8" />
            </g>
          </svg>
        </span>
        <span className={styles.label} aria-hidden="true">
          <span data-exit={!!selected}>{locale.toUpperCase()}</span>
          {selected && <span data-enter>{selected.toUpperCase()}</span>}
        </span>
        <svg className={styles.chevron} viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.6 6 7.6l3-3" />
        </svg>
      </button>

      <ul
        ref={list}
        id={listId}
        className={styles.list}
        role="listbox"
        aria-label={t('language')}
        aria-hidden={!open}
        aria-activedescendant={open ? `${listId}-${locales[active]}` : undefined}
        tabIndex={-1}
        onKeyDown={handleListKey}
      >
        {locales.map((item, index) => (
          <li
            key={item}
            id={`${listId}-${item}`}
            role="option"
            lang={item}
            aria-selected={(selected ?? locale) === item}
            data-active={open && active === index}
            className={styles.option}
            onPointerEnter={() => setActive(index)}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => select(item)}
          >
            <span>{names[item]}</span>
            <em>{item.toUpperCase()}</em>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-6.5" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  )
}
