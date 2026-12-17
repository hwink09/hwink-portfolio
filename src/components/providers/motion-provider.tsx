'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'motion/react'

interface MotionProviderProps {
  children: ReactNode
}

// Shared animation configuration with reduced motion support
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
