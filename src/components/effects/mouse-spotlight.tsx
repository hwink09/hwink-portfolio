'use client'

import { useEffect, useRef } from 'react'

export function MouseSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const spotlight = spotlightRef.current

    if (!spotlight) return

    // Update spotlight position without triggering React re-renders
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return

      spotlight.style.setProperty('--mouse-x', `${event.clientX}px`)
      spotlight.style.setProperty('--mouse-y', `${event.clientY}px`)
      spotlight.style.opacity = '1'
    }

    // Hide spotlight when the pointer leaves the viewport
    const handlePointerLeave = () => {
      spotlight.style.opacity = '0'
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.documentElement.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return <div ref={spotlightRef} aria-hidden="true" className="mouse-spotlight" />
}
