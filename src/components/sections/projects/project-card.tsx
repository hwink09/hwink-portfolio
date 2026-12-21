// Lucian UX/UI Prompt #049 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#049
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { SiGithub } from 'react-icons/si'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import styles from './project-card.module.css'
import { technologies } from './project-technologies'
import type { Project } from './projects-data'

type ProjectCardProps = {
  project: Project
}

export async function ProjectCard({ project }: ProjectCardProps) {
  const t = await getTranslations('Projects')
  const isCompleted = project.status === 'completed'

  return (
    <article
      className={cn(
        styles.card,
        'grid h-full overflow-hidden rounded-2xl border bg-card/60 backdrop-blur-sm',
        project.featured && 'lg:grid-cols-2'
      )}
    >
      {/* Project cover */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes={
            project.featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 768px) 50vw, 100vw'
          }
          className={cn(styles.cover, 'object-cover')}
        />
      </div>

      {/* Project information */}
      <div className="flex flex-col justify-center gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            {t(`items.${project.id}.category`)}
          </span>

          {/* Development status */}
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
              isCompleted
                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                : 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400'
            )}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />

            {t(`status.${project.status}`)}
          </span>
        </div>

        {/* Project title and description */}
        <h3
          className={cn('font-heading text-2xl font-semibold', project.featured && 'lg:text-3xl')}
        >
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {t(`items.${project.id}.description`)}
        </p>

        {/* Technology stack */}
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((key) => {
              const { name, Icon, color } = technologies[key]

              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background/50 px-2.5 py-1 text-xs font-medium"
                >
                  <Icon aria-hidden="true" className={cn('size-3.5', color)} />

                  {name}
                </span>
              )
            })}
          </div>
        )}

        {/* Repository and live demo links */}
        {(project.repositories.length > 0 || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-2 border-t pt-4">
            {project.repositories.map((repository) => (
              <Button key={repository.url} variant="outline" asChild>
                <a
                  href={repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} - ${repository.label}`}
                >
                  <SiGithub aria-hidden="true" />
                  {repository.label}
                </a>
              </Button>
            ))}

            {project.demo && (
              <Button asChild>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} - ${t('actions.liveDemo')}`}
                >
                  {t('actions.liveDemo')}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
