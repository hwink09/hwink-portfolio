import { Code2, Braces, Terminal, Layers } from 'lucide-react'

import { PortraitCarousel } from './portrait-carousel'

interface HeroVisualProps {
  name: string
}

// Icons distributed evenly around the orbit
const orbitIcons = [
  { Icon: Code2, position: 'top-0 left-1/2' },
  { Icon: Braces, position: 'top-1/2 left-full' },
  { Icon: Terminal, position: 'top-full left-1/2' },
  { Icon: Layers, position: 'top-1/2 left-0' }
]

export function HeroVisual({ name }: HeroVisualProps) {
  return (
    <div className="relative isolate mx-auto w-full max-w-md">
      {/* Ambient portrait glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10%] -z-10 rounded-full bg-brand/25 blur-[90px]"
      />

      {/* Outer decorative ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[3%] top-[12%] -z-10 aspect-square rounded-full border border-dashed border-brand/20"
      />

      {/* Animated orbit with glass icons */}
      <div
        aria-hidden="true"
        className="hero-orbit pointer-events-none absolute inset-x-[8%] top-[16%] -z-10 aspect-square rounded-full border border-brand/30"
      >
        {orbitIcons.map(({ Icon, position }) => (
          <div key={position} className={`absolute ${position} -translate-x-1/2 -translate-y-1/2`}>
            <div className="hero-glass hero-orbit-icon">
              <Icon className="size-5 text-primary sm:size-7" />
            </div>
          </div>
        ))}
      </div>

      {/* Animated personal portraits */}
      <PortraitCarousel name={name} />
    </div>
  )
}
