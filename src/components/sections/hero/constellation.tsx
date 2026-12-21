// Lucian UX/UI Prompt #341 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#341
'use client'

import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
type Particle = Point & { vx: number; vy: number; born: number }

const LINK = 72
const POINTER_LINK = 120
const MAX_PARTICLES = 120

export function Constellation({ linksLabel }: { linksLabel: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const count = countRef.current
    const hero = canvas?.closest('section')
    const context = canvas?.getContext('2d')
    if (!canvas || !count || !hero || !context) return

    const surface = canvas
    const counter = count
    const ctx = context
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const particles: Particle[] = []
    let width = 0
    let height = 0
    let pointer: Point | null = null
    let visible = false
    let frameId = 0
    let last = 0
    let lastLinkCount = -1
    let brandColor = ''
    let primaryColor = ''
    let dotColor = ''

    function readTheme() {
      const style = getComputedStyle(surface)
      brandColor = style.getPropertyValue('--brand').trim()
      primaryColor = style.getPropertyValue('--primary').trim()
      dotColor = style.color
    }

    function line(from: Point, to: Point, opacity: number, thickness: number) {
      ctx.globalAlpha = opacity
      ctx.lineWidth = thickness
      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
      ctx.stroke()
    }

    function dot(point: Point, radius: number) {
      ctx.beginPath()
      ctx.arc(point.x, point.y, radius, 0, 6.2832)
      ctx.fill()
    }

    function draw(now: number) {
      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = brandColor
      let links = 0

      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const from = particles[a]
          const to = particles[b]
          const dx = from.x - to.x
          const dy = from.y - to.y
          if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue
          const distance = Math.hypot(dx, dy)
          if (distance > LINK) continue
          links++
          line(from, to, (1 - distance / LINK) * 0.45, 1)
        }
      }

      if (pointer) {
        ctx.strokeStyle = ctx.fillStyle = primaryColor
        for (const particle of particles) {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y)
          if (distance > POINTER_LINK) continue
          links++
          line(pointer, particle, (1 - distance / POINTER_LINK) * 0.8, 1.3)
        }
        ctx.globalAlpha = 1
        dot(pointer, 3.5)
      }

      ctx.globalAlpha = 0.55
      ctx.fillStyle = dotColor
      for (const particle of particles) {
        const age = (now - particle.born) / 600
        dot(particle, particle.born && age < 1 ? 1.6 + (1 - age) * 2.4 : 1.6)
      }
      if (links !== lastLinkCount) {
        counter.textContent = String(links)
        lastLinkCount = links
      }
    }

    function frame(now: number) {
      frameId = 0
      if (!visible || reducedMotion.matches) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      for (const particle of particles) {
        if (pointer) {
          const dx = pointer.x - particle.x
          const dy = pointer.y - particle.y
          const distance = Math.hypot(dx, dy)
          if (distance < POINTER_LINK && distance > 12) {
            particle.vx += (dx / distance) * 28 * dt
            particle.vy += (dy / distance) * 28 * dt
          }
        }
        if (Math.hypot(particle.vx, particle.vy) > 30) {
          particle.vx *= 1 - 1.5 * dt
          particle.vy *= 1 - 1.5 * dt
        }
        particle.x += particle.vx * dt
        particle.y += particle.vy * dt
        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1
          particle.x = Math.max(0, Math.min(width, particle.x))
        }
        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1
          particle.y = Math.max(0, Math.min(height, particle.y))
        }
      }
      draw(now)
      frameId = window.requestAnimationFrame(frame)
    }

    function update() {
      window.cancelAnimationFrame(frameId)
      frameId = 0
      if (reducedMotion.matches) {
        pointer = null
        draw(performance.now() + 600)
      } else if (visible) {
        last = performance.now()
        frameId = window.requestAnimationFrame(frame)
      }
    }

    function resize() {
      width = surface.clientWidth
      height = surface.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      surface.width = width * dpr
      surface.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles.length = 0
      const density = Math.min(MAX_PARTICLES, Math.max(72, Math.round((width * height) / 3500)))
      for (let i = 0; i < density; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 22,
          vy: (Math.random() - 0.5) * 22,
          born: 0
        })
      }
      draw(performance.now())
    }

    function locate(event: PointerEvent): Point {
      const rect = surface.getBoundingClientRect()
      return { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }

    function move(event: PointerEvent) {
      if (!reducedMotion.matches && event.pointerType !== 'touch') pointer = locate(event)
    }

    function leave() {
      pointer = null
    }

    function burst(event: PointerEvent) {
      if (
        reducedMotion.matches ||
        !(event.target instanceof Element) ||
        event.target.closest('a, button, input, [data-intro="loading"]')
      )
        return

      const point = locate(event)
      const born = performance.now()
      for (let k = 0; k < 9; k++) {
        const angle = (k / 9) * Math.PI * 2 + Math.random() * 0.4
        const speed = 60 + Math.random() * 70
        particles.push({ ...point, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, born })
        if (particles.length > MAX_PARTICLES) particles.shift()
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const size = new ResizeObserver(resize)
    const theme = new MutationObserver(() => {
      readTheme()
      if (reducedMotion.matches) draw(performance.now())
    })

    readTheme()
    intersection.observe(surface)
    size.observe(surface)
    theme.observe(document.documentElement, { attributeFilter: ['class'] })
    reducedMotion.addEventListener('change', update)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    hero.addEventListener('pointerdown', burst)
    return () => {
      window.cancelAnimationFrame(frameId)
      intersection.disconnect()
      size.disconnect()
      theme.disconnect()
      reducedMotion.removeEventListener('change', update)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      hero.removeEventListener('pointerdown', burst)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full text-primary" />
      <div className="absolute start-4 top-3.5 rounded-full bg-muted/80 px-2.5 py-1 font-mono text-xs text-muted-foreground">
        <span ref={countRef}>0</span> {linksLabel}
      </div>
    </div>
  )
}
