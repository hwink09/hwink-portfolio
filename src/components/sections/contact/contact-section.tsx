import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Reveal } from '@/components/effects/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { SocialLinks } from '@/components/shared/social-links'
import { Button } from '@/components/ui/button'

const email = 'hwink.dev@gmail.com'

export async function ContactSection() {
  const t = await getTranslations('Contact')

  return (
    <section id="contact" className="relative section-spacing">
      <div className="page-container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border bg-card/60 p-8 backdrop-blur-sm sm:p-12">
            {/* Decorative background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 size-72 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
            />

            {/* Contact information */}
            <div className="relative flex flex-col items-center gap-5 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10">
                <Mail className="size-8 text-primary" aria-hidden="true" />
              </div>

              <h3 className="font-heading text-2xl font-semibold sm:text-3xl">{t('card.title')}</h3>

              <p className="max-w-md leading-relaxed text-muted-foreground">
                {t('card.description')}
              </p>

              <a
                href={`mailto:${email}`}
                className="font-medium break-all text-primary hover:underline"
              >
                {email}
              </a>

              {/* Direct email action */}
              <Button size="lg" asChild>
                <a href={`mailto:${email}`}>
                  <Send aria-hidden="true" />
                  {t('card.emailAction')}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>

              {/* Social profiles */}
              <div className="mt-2 flex w-full justify-center border-t pt-6">
                <SocialLinks />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
