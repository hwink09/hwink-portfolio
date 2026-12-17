import { Reveal } from '@/components/effects/reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl space-y-4 text-center md:mb-14">
      {/* Section label */}
      <Reveal>
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-primary" />

          <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            {eyebrow}
          </span>

          <span aria-hidden="true" className="h-px w-6 bg-primary" />
        </div>
      </Reveal>

      {/* Section title */}
      <Reveal delay={0.2}>
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>

      {/* Optional section description */}
      {description && (
        <Reveal delay={0.4}>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
