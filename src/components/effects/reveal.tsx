'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 24,
        filter: reducedMotion ? 'blur(0px)' : 'blur(6px)'
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)'
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 1.2,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
