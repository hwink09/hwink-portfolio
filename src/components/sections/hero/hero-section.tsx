import { ArrowRight, Download } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { SocialLinks } from '@/components/shared/social-links'
import { Button } from '@/components/ui/button'

import { Constellation } from './constellation'
import { HeroIntro } from './hero-intro'
import { HeroRole } from './hero-role'
import { HeroVisual } from './hero-visual'

export async function HeroSection() {
  const t = await getTranslations('Hero')

  return (
    <section id="home" className="relative isolate overflow-x-clip">
      <Constellation linksLabel={t('intro.links')} />
      <HeroIntro name={t('name')}>
        <div className="page-container flex min-h-[calc(100svh-4rem)] items-center section-spacing">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-8">
            {/* Hero content */}
            <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
              <div className="space-y-3">
                <div data-intro-stage="greeting">
                  <p className="text-lg font-medium text-muted-foreground">{t('greeting')}</p>
                </div>

                <div data-intro-stage="name">
                  <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                    {t('name')}
                  </h1>
                </div>

                <HeroRole>{t('role')}</HeroRole>
              </div>

              {/* Personal introduction */}
              <p
                data-intro-stage="details"
                className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {t('description')}
              </p>

              {/* Primary actions */}
              <div
                data-intro-stage="details"
                className="flex flex-wrap justify-center gap-3 lg:justify-start"
              >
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

              {/* Social profiles */}
              <div data-intro-stage="details">
                <SocialLinks />
              </div>
            </div>

            {/* Animated profile visual */}
            <div data-intro-stage="portrait" className="w-full">
              <HeroVisual name={t('name')} />
            </div>
          </div>
        </div>
      </HeroIntro>
    </section>
  )
}
