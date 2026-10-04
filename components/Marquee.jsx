'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'
import { marquee } from '@/lib/data'

const BASE_SPEED = 2.2 // xPercent per second

// Infinite ticker that speeds up and flips direction with scroll velocity.
export default function Marquee() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const setX = gsap.quickSetter(track.current, 'xPercent')
      const wrap = gsap.utils.wrap(-50, 0)
      let x = 0
      let dir = -1
      let boost = 0

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          dir = self.direction === 1 ? -1 : 1
          boost = Math.min(Math.abs(self.getVelocity()) / 220, 8)
        },
      })

      const tick = (_, dt) => {
        if (!st.isActive) return
        boost *= 0.94
        x = wrap(x + dir * BASE_SPEED * (1 + boost) * (dt / 1000))
        setX(x)
      }
      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    },
    { scope: root }
  )

  const row = (
    <div className="flex shrink-0 items-center">
      {marquee.map((word, i) => (
        <span key={word} className="flex items-center">
          <span className={i % 2 ? 'outline-text' : 'text-fg'}>{word}</span>
          <span className="mx-[0.35em] inline-block size-[0.14em] rounded-full bg-violet-soft" />
        </span>
      ))}
    </div>
  )

  return (
    <div ref={root} aria-hidden="true" className="overflow-hidden border-y border-line py-6 md:py-9">
      <div
        ref={track}
        className="flex w-max will-change-transform text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-none tracking-[-0.05em]"
      >
        {row}
        {row}
      </div>
    </div>
  )
}
