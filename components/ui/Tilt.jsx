'use client'

import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

// 3D tilt toward the cursor with a moving glare highlight.
// The box is measured on the untransformed wrapper, at most every 150ms.
export default function Tilt({ children, className = '', max = 9, glare = true }) {
  const wrap = useRef(null)
  const box = useRef({ left: 0, top: 0, width: 1, height: 1, at: 0 })
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18 })
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.2), transparent 55%)`

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse') return
    if (e.timeStamp - box.current.at > 150) {
      const r = wrap.current.getBoundingClientRect()
      box.current = { left: r.left, top: r.top, width: r.width, height: r.height, at: e.timeStamp }
    }
    const { left, top, width, height } = box.current
    const px = Math.min(1, Math.max(0, (e.clientX - left) / width))
    const py = Math.min(1, Math.max(0, (e.clientY - top) / height))
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
  }

  function reset() {
    rx.set(0)
    ry.set(0)
    box.current.at = 0
  }

  return (
    <div
      ref={wrap}
      className={className}
      style={{ perspective: 1100 }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group/tilt relative h-full w-full rounded-[inherit]"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover/tilt:opacity-100"
            style={{ background: glareBg }}
          />
        )}
      </motion.div>
    </div>
  )
}
