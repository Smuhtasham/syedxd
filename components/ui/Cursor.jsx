'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Exact dot + a snappy ring that swells over links (and shows `data-cursor` labels),
// plus a soft light that "screens" onto whatever is under the cursor.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.35 })
  const ry = useSpring(y, { stiffness: 700, damping: 45, mass: 0.35 })
  const lx = useSpring(x, { stiffness: 220, damping: 30, mass: 0.6 })
  const ly = useSpring(y, { stiffness: 220, damping: 30, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    let shown = false
    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!shown) {
        shown = true
        setVisible(true)
      }
    }
    const onOver = (e) => {
      const target = e.target.closest?.('a, button, [data-cursor], [role="tab"]')
      setHover(Boolean(target))
      setLabel(target?.dataset.cursor ?? '')
    }
    const onLeave = () => {
      shown = false
      setVisible(false)
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const ring = label ? 88 : hover ? 54 : 34

  return (
    <>
      {/* light cast onto the page */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[85] mix-blend-screen will-change-transform"
        style={{ x: lx, y: ly }}
      >
        <motion.div
          className="size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgb(237 233 254 / 0.16) 0%, rgb(167 139 250 / 0.10) 18%, rgb(139 92 246 / 0.04) 40%, transparent 65%)',
          }}
          animate={{ opacity: visible ? 1 : 0, scale: hover ? 0.7 : 1 }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] will-change-transform"
        style={{ x, y }}
      >
        <motion.div
          className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-pale shadow-[0_0_12px_2px_rgba(196,181,253,0.8)]"
          animate={{ opacity: visible && !label ? 1 : 0, scale: down ? 0.5 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] will-change-transform"
        style={{ x: rx, y: ry }}
      >
        <motion.div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${
            label
              ? 'border-transparent bg-violet text-white shadow-[0_0_40px_-6px_rgba(139,92,246,0.9)]'
              : hover
                ? 'border-violet-soft/80 bg-violet/10'
                : 'border-white/25'
          }`}
          animate={{ width: ring, height: ring, opacity: visible ? 1 : 0, scale: down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          {label && <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{label}</span>}
        </motion.div>
      </motion.div>
    </>
  )
}
