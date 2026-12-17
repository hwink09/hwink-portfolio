'use client'

import { useEffect, useRef } from 'react'

export function MouseSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const spotlight = spotlightRef.current
    const container = spotlight?.parentElement

    if (!spotlight || !container) return

    // Update the spotlight position without triggering React re-renders
    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return

      const rect = container!.getBoundingClientRect()

      spotlight!.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
      spotlight!.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
    }

    container.addEventListener('pointermove', handlePointerMove)

    return () => {
      container.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="mouse-spotlight pointer-events-none absolute inset-0 -z-10"
    />
  )
}
