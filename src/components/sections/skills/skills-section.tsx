import { getTranslations } from 'next-intl/server'

import { Reveal } from '@/components/effects/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

import { skills } from './skills-data'

export async function SkillsSection() {
  const t = await getTranslations('Skills')

  return (
    <section id="skills" className="relative py-10 md:py-14">
      <div className="page-container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
      </div>

      {/* Infinite technology logo marquee */}
      <Reveal delay={0.2}>
        <div className="tech-marquee">
          <div className="tech-marquee-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="tech-marquee-group"
              >
                {skills.map(({ name, Icon, color }) => (
                  <li key={name} title={name} className="flex shrink-0 items-center justify-center">
                    <Icon
                      role="img"
                      aria-label={name}
                      style={{ color }}
                      className="size-10 transition-transform duration-300 hover:scale-110 motion-reduce:transition-none sm:size-12"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
