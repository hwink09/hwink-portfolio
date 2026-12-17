import Image from 'next/image'
import { BookOpen, CodeXml, GraduationCap, Lightbulb, UserRound } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Reveal } from '@/components/effects/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

import { AboutCard } from './about-card'
import { ExperienceCard } from './experience-card'

// Personal values with icons and colors
const values = [
  {
    key: 'learning',
    Icon: BookOpen,
    className: 'border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-400'
  },
  {
    key: 'problemSolving',
    Icon: Lightbulb,
    className: 'border-purple-500/20 bg-purple-500/10 text-purple-700 dark:text-purple-400'
  },
  {
    key: 'development',
    Icon: CodeXml,
    className: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
  }
] as const

export async function AboutSection() {
  const t = await getTranslations('About')

  return (
    <section id="about" className="relative section-spacing">
      <div className="page-container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />

        {/* Responsive bento grid */}
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {/* Personal introduction */}
          <Reveal className="md:col-span-2">
            <AboutCard>
              <UserRound className="size-8 text-primary" aria-hidden="true" />

              <h3 className="font-heading text-2xl font-semibold">{t('introduction.title')}</h3>

              <p className="leading-relaxed text-muted-foreground">
                {t('introduction.description')}
              </p>

              {/* Personal value badges */}
              <div className="mt-auto flex flex-wrap gap-2">
                {values.map(({ key, Icon, className }) => (
                  <span
                    key={key}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${className}`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {t(`introduction.values.${key}`)}
                  </span>
                ))}
              </div>
            </AboutCard>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.1}>
            <AboutCard>
              <GraduationCap className="size-8 text-primary" aria-hidden="true" />

              <h3 className="font-heading text-xl font-semibold">{t('education.title')}</h3>

              <div className="w-fit max-w-full rounded-xl bg-white p-3">
                <Image
                  src="/images/organizations/fpt-university-logo.svg"
                  alt=""
                  width={180}
                  height={70}
                  className="h-auto max-h-14 w-auto max-w-full object-contain"
                />
              </div>

              <div className="space-y-1">
                <p className="font-semibold">{t('education.university')}</p>

                <p className="text-sm text-muted-foreground">{t('education.major')}</p>

                <p className="text-sm font-medium text-primary">{t('education.status')}</p>
              </div>
            </AboutCard>
          </Reveal>

          {/* Full-width internship experience */}
          <Reveal delay={0.1} className="md:col-span-3">
            <ExperienceCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
