'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Pulls its child toward the mouse while hovered. The resting centre is measured
// once on enter, so the element's own movement doesn't feed back into the pull.
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const center = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.35 })

  function onPointerEnter(e) {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    center.current = [r.left + r.width / 2 - x.get(), r.top + r.height / 2 - y.get()]
  }

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse') return
    if (!center.current) onPointerEnter(e)
    x.set((e.clientX - center.current[0]) * strength)
    y.set((e.clientY - center.current[1]) * strength)
  }

  function reset() {
    center.current = null
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
