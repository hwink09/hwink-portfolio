// Lucian UX/UI Prompt #008 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#008
'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'

import styles from './contact-email.module.css'

export function ContactEmail({ email }: { email: string }) {
  const t = useTranslations('Contact.card')
  const [status, setStatus] = useState<'idle' | 'pending' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (status !== 'copied') return

    const timeout = window.setTimeout(() => setStatus('idle'), 1800)
    return () => window.clearTimeout(timeout)
  }, [status])

  async function copyEmail() {
    if (status === 'pending') return

    setStatus('pending')
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <div className="max-w-full">
      <div className="flex items-center justify-center gap-2">
        <span className="min-w-0 font-medium break-all text-primary">{email}</span>
        <Button
          type="button"
          size="icon"
          variant="outline"
          className={styles.button}
          aria-label={t('copyEmail')}
          aria-disabled={status === 'pending' || undefined}
          data-copied={status === 'copied' ? '' : undefined}
          onClick={copyEmail}
        >
          <svg className={styles.copy} viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
            <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
          </svg>
          <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.5 12.5l4.2 4.2L18.5 8" />
          </svg>
        </Button>
      </div>
      <p role="status" className="text-sm text-foreground">
        {status === 'copied' && t('emailCopied')}
        {status === 'failed' && t('emailCopyFailed')}
      </p>
    </div>
  )
}
