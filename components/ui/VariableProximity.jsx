'use client'

import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/runtime'

const smooth = (t) => t * t * (3 - 2 * t)

// Letters get heavier as the cursor approaches (variable font weight axis).
// Only active while on screen; letter positions are cached in page coordinates
// and re-measured at most once a second, so moving the mouse never forces layout.
export default function VariableProximity({
  text,
  from = 400,
  to = 900,
  radius = 240,
  className = '',
  charClassName = '',
}) {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const el = root.current
    const chars = [...el.querySelectorAll('[data-char]')]
    const weights = chars.map(() => from)
    let centers = []
    let box = null
    let measuredAt = -Infinity
    let inView = false
    let mx = -1e5
    let my = -1e5
    let raf = 0

    const measure = () => {
      const sx = window.scrollX
      const sy = window.scrollY
      const b = el.getBoundingClientRect()
      box = { left: b.left + sx, right: b.right + sx, top: b.top + sy, bottom: b.bottom + sy }
      centers = chars.map((c) => {
        const r = c.getBoundingClientRect()
        return [r.left + r.width / 2 + sx, r.top + r.height / 2 + sy]
      })
      measuredAt = performance.now()
    }

    const settled = () => weights.every((w) => Math.abs(w - from) < 0.5)

    const tick = () => {
      raf = 0
      if (performance.now() - measuredAt > 1000) measure()
      const px = mx + window.scrollX
      const py = my + window.scrollY
      let moving = false
      for (let i = 0; i < chars.length; i++) {
        const d = Math.hypot(px - centers[i][0], py - centers[i][1])
        const target = from + (to - from) * smooth(Math.max(0, 1 - d / radius))
        const next = weights[i] + (target - weights[i]) * 0.22
        if (Math.abs(target - next) > 0.5) moving = true
        if (Math.round(next) !== Math.round(weights[i])) {
          chars[i].style.fontVariationSettings = `"wght" ${Math.round(next)}`
        }
        weights[i] = next
      }
      if (moving) raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (!inView || raf) return
      if (box) {
        const px = mx + window.scrollX
        const py = my + window.scrollY
        const near = px > box.left - radius && px < box.right + radius && py > box.top - radius && py < box.bottom + radius
        if (!near && settled()) return
      }
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      measuredAt = -Infinity
      if (inView && !box) requestAnimationFrame(measure)
    })
    io.observe(el)
    const onResize = () => { measuredAt = -Infinity }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [from, to, radius])

  return (
    <span ref={root} className={className}>
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) =>
        ch === ' ' ? (
          ' '
        ) : (
          <span
            key={i}
            data-char=""
            aria-hidden="true"
            className={`inline-block ${charClassName}`}
            style={{ fontVariationSettings: `"wght" ${from}` }}
          >
            {ch}
          </span>
        )
      )}
    </span>
  )
}
