'use client'

import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'
import { prefersReducedMotion } from '@/lib/runtime'

const toAngles = ([lat, lng]) => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180]

// Draggable WebGL globe (cobe) with a home marker and arcs to other places.
export default function Globe({ home, places = [], className = '' }) {
  const canvas = useRef(null)
  const dragStart = useRef(null)
  const drag = useRef(0)
  const dragTarget = useRef(0)

  useEffect(() => {
    const el = canvas.current
    const reduce = prefersReducedMotion()
    const [focusPhi, focusTheta] = toAngles(home)
    let phi = focusPhi - 0.5
    let width = el.offsetWidth
    let raf = 0

    const globe = createGlobe(el, {
      devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
      width,
      height: width,
      phi,
      theta: focusTheta * 0.6,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 14000,
      mapBrightness: 5,
      baseColor: [0.22, 0.18, 0.32],
      markerColor: [0.37, 0.92, 0.83],
      glowColor: [0.42, 0.32, 0.78],
      markers: [
        { location: home, size: 0.09 },
        ...places.map((p) => ({ location: p, size: 0.04, color: [0.77, 0.71, 0.99] })),
      ],
      arcs: places.map((p) => ({ from: home, to: p })),
      arcColor: [0.65, 0.55, 0.98],
      arcWidth: 0.6,
      arcHeight: 0.32,
      markerElevation: 0.02,
    })

    // Only render while on screen.
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (dragStart.current === null && !reduce) phi += 0.0025
      drag.current += (dragTarget.current - drag.current) * 0.1
      globe.update({ phi: phi + drag.current })
    }
    globe.update({ phi })
    requestAnimationFrame(() => { el.style.opacity = '1' })

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      raf = 0
      if (e.isIntersecting) loop()
    })
    io.observe(el)
    const ro = new ResizeObserver(() => {
      width = el.offsetWidth
      globe.update({ width, height: width })
    })
    ro.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      globe.destroy()
    }
  }, [home, places])

  return (
    <canvas
      ref={canvas}
      data-cursor="Drag"
      aria-hidden="true"
      className={`aspect-square w-full cursor-grab opacity-0 transition-opacity duration-1000 active:cursor-grabbing ${className}`}
      style={{ touchAction: 'pan-y', contain: 'layout paint size' }}
      onPointerDown={(e) => {
        dragStart.current = e.clientX - dragTarget.current * 200
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerUp={() => { dragStart.current = null }}
      onPointerCancel={() => { dragStart.current = null }}
      onPointerMove={(e) => {
        if (dragStart.current !== null) dragTarget.current = (e.clientX - dragStart.current) / 200
      }}
    />
  )
}
