import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { SiReact, SiNodedotjs, SiExpress } from 'react-icons/si'
import { Award, BriefcaseBusiness, CalendarDays, Users, Library } from 'lucide-react'

import { AboutCard } from './about-card'

// Technology icons and brand colors
const technologies = {
  react: {
    name: 'React',
    Icon: SiReact,
    className: 'text-[#087EA4] dark:text-[#61DAFB]'
  },
  nodejs: {
    name: 'Node.js',
    Icon: SiNodedotjs,
    className: 'text-[#339933] dark:text-[#68A063]'
  },
  express: {
    name: 'Express.js',
    Icon: SiExpress,
    className: 'text-foreground'
  }
} as const

// Internship projects and their technology stacks
const projects = [
  {
    key: 'labcore',
    Icon: Users,
    technologies: ['react', 'nodejs', 'express']
  },
  {
    key: 'library',
    Icon: Library,
    technologies: ['react']
  }
] as const

export async function ExperienceCard() {
  const t = await getTranslations('About.experience')

  return (
    <AboutCard icon={BriefcaseBusiness} title={t('company')} className="md:col-span-3">
      {/* Company information */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="rounded-xl bg-white p-3">
          <Image
            src="/images/organizations/fpt-software-logo.svg"
            alt=""
            width={144}
            height={60}
            className="h-12 w-auto object-contain"
          />
        </div>

        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{t('position')}</p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-4" aria-hidden="true" />
            <span>{t('period')}</span>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {t('description')}
      </p>

      {/* Internship achievements */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1 rounded-xl border bg-muted/50 p-4">
          <p className="font-heading text-3xl font-bold text-primary">9.5</p>

          <p className="text-xs text-muted-foreground">{t('scoreLabel')}</p>
        </div>

        <div className="space-y-1 rounded-xl border bg-muted/50 p-4">
          <Award className="size-7 text-primary" aria-hidden="true" />

          <p className="font-semibold">{t('talentPool')}</p>

          <p className="text-xs text-muted-foreground">{t('talentPoolDescription')}</p>
        </div>
      </div>

      {/* Project experience */}
      <div className="space-y-4 border-t pt-4">
        <h4 className="font-heading font-semibold">{t('projectsTitle')}</h4>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map(({ key, Icon: ProjectIcon, technologies: stack }) => (
            <div key={key} className="flex flex-col gap-3 rounded-xl border bg-muted/30 p-5">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <ProjectIcon className="size-5 text-primary" aria-hidden="true" />
              </div>

              <h5 className="font-heading text-lg font-semibold">{t(`projects.${key}.name`)}</h5>

              <p className="text-sm font-medium text-primary">{t(`projects.${key}.role`)}</p>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(`projects.${key}.description`)}
              </p>

              {/* Technology badges */}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {stack.map((technology) => {
                  const { name, Icon, className } = technologies[technology]

                  return (
                    <span
                      key={technology}
                      className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-3 py-1.5 text-xs font-medium"
                    >
                      <Icon className={`size-4 ${className}`} aria-hidden="true" />
                      {name}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AboutCard>
  )
}
