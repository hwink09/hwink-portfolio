// Lucian UX/UI Prompt #421 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#421
import { getTranslations } from 'next-intl/server'

import { Reveal } from '@/components/effects/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

import styles from './skills-section.module.css'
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
        <div className={styles.marquee}>
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className={styles.group}>
                {skills.map(({ name, Icon, color }) => (
                  <li key={name} tabIndex={copy === 0 ? 0 : undefined} className={styles.logo}>
                    <Icon aria-hidden="true" style={{ color }} className="size-10 sm:size-12" />
                    <span className={styles.name}>{name}</span>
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
