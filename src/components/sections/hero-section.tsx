import { ArrowRight, Download } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { AmbientBackground } from '@/components/effects/ambient-background'
import { MouseSpotlight } from '@/components/effects/mouse-spotlight'
import { Reveal } from '@/components/effects/reveal'
import { Button } from '@/components/ui/button'

import { HeroVisual } from './hero-visual'
import { SocialLinks } from './social-links'

export async function HeroSection() {
  const t = await getTranslations('Hero')

  return (
    <section id="home" className="relative isolate">
      {/* Interactive background effects */}
      <AmbientBackground />
      <MouseSpotlight />

      <div className="page-container flex min-h-[calc(100svh-4rem)] items-center section-spacing">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-8">
          {/* Hero content */}
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <div className="space-y-3">
              <Reveal>
                <p className="text-lg font-medium text-muted-foreground">{t('greeting')}</p>
              </Reveal>

              <Reveal delay={0.2}>
                <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                  {t('name')}
                </h1>
              </Reveal>

              <Reveal delay={0.4}>
                <p className="bg-linear-to-r from-primary to-brand bg-clip-text font-heading text-3xl font-semibold text-transparent sm:text-4xl lg:text-5xl dark:to-sky-300">
                  {t('role')}
                </p>
              </Reveal>
            </div>

            {/* Personal introduction */}
            <Reveal delay={0.6}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t('description')}
              </p>
            </Reveal>

            {/* Primary actions */}
            <Reveal delay={0.8}>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="group h-12 rounded-xl px-6 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <a href="#projects">
                    {t('viewProjects')}
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-xl bg-background/50 px-6 text-sm backdrop-blur-md"
                  disabled
                >
                  <Download />
                  {t('downloadCV')}
                </Button>
              </div>
            </Reveal>

            {/* Social profiles */}
            <Reveal delay={1}>
              <SocialLinks />
            </Reveal>
          </div>

          {/* Animated profile visual */}
          <Reveal delay={0.3} className="w-full">
            <HeroVisual name={t('name')} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
