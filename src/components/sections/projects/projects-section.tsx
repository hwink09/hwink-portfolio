import { getTranslations } from 'next-intl/server'

import { Reveal } from '@/components/effects/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

import { ProjectCard } from './project-card'
import { projects } from './projects-data'

export async function ProjectsSection() {
  const t = await getTranslations('Projects')

  return (
    <section id="projects" className="relative section-spacing">
      <div className="page-container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />

        {/* Responsive featured and completed project grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.1}
              className={project.featured ? 'md:col-span-2' : undefined}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
