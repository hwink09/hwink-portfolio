'use client'

import Image from 'next/image'
import { useContext, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useTranslations } from 'next-intl'

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

import { HeroIntroRunning } from './hero-intro'

interface PortraitCarouselProps {
  name: string
}

// Portrait assets and animation settings
const portraits = [
  '/images/profile/portrait-01.webp',
  '/images/profile/portrait-02.webp',
  '/images/profile/portrait-03.webp'
]

const AUTOPLAY_INTERVAL = 3000
const TRANSITION_DURATION = 0.8
const SLIDE_DISTANCE = 28

export function PortraitCarousel({ name }: PortraitCarouselProps) {
  const t = useTranslations('Hero')
  const reducedMotion = usePrefersReducedMotion()
  const introRunning = useContext(HeroIntroRunning)

  const [activeIndex, setActiveIndex] = useState(0)

  // Automatically cycle through portraits
  useEffect(() => {
    if (reducedMotion || introRunning) return

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % portraits.length)
    }, AUTOPLAY_INTERVAL)

    return () => window.clearTimeout(timeout)
  }, [activeIndex, introRunning, reducedMotion])

  return (
    <div className="relative">
      {/* Preloaded portrait layers */}
      <div className="relative aspect-3/4 w-full">
        {portraits.map((portrait, index) => {
          const isActive = activeIndex === index

          return (
            <motion.div
              key={portrait}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                x: isActive || reducedMotion ? 0 : SLIDE_DISTANCE,
                scale: isActive || reducedMotion ? 1 : 0.96
              }}
              transition={{
                duration: reducedMotion ? 0 : TRANSITION_DURATION,
                ease: 'easeInOut'
              }}
              aria-hidden={!isActive}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={portrait}
                alt={isActive ? name : ''}
                fill
                sizes="(max-width: 480px) 100vw, 448px"
                loading="eager"
                fetchPriority={index === 0 ? 'high' : 'low'}
                className="hero-portrait object-contain object-bottom"
              />
            </motion.div>
          )
        })}
      </div>

      {/* Manual portrait navigation */}
      <div className="relative z-10 mt-4 flex items-center justify-center gap-1">
        {portraits.map((portrait, index) => (
          <button
            key={portrait}
            type="button"
            aria-label={t('showPortrait', { number: index + 1 })}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full"
          >
            <span
              className={cn(
                'h-2 rounded-full transition-all duration-300 motion-reduce:transition-none',
                activeIndex === index ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/30'
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
