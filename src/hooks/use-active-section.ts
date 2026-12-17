'use client'

import { useEffect, useState } from 'react'

import { navigationItems, type NavigationKey } from '@/components/layout/header/navigation-items'

export function useActiveSection() {
  const [active, setActive] = useState<NavigationKey>('home')

  useEffect(() => {
    let frameId: number | null = null

    // Cache section elements
    const sections = navigationItems.map(({ key, href }) => ({
      key,
      element: document.getElementById(href.slice(1))
    }))

    // Determine the active section from the current scroll position
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY
      const viewportHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      // Keep Contact active when reaching the bottom of the page
      if (scrollPosition + viewportHeight >= documentHeight - 4) {
        setActive('contact')
        return
      }

      const offset = viewportHeight * 0.3
      let current: NavigationKey = 'home'

      for (const { key, element } of sections) {
        if (element && element.getBoundingClientRect().top <= offset) {
          current = key
        }
      }

      setActive(current)
    }

    // Limit scroll calculations to one per animation frame
    const handleScroll = () => {
      if (frameId !== null) return

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection()
        frameId = null
      })
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    window.addEventListener('hashchange', handleScroll)

    // Clean up listeners and pending animation frames
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('hashchange', handleScroll)

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return active
}
