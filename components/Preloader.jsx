'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { jumpToHash, lockScroll, markReady, prefersReducedMotion } from '@/lib/runtime'

// Matches the tween's start state so the SSR markup doesn't flash before hydration.
const HIDDEN = { transform: 'translateY(110%)' }

export default function Preloader({ year }) {
  const root = useRef(null)
  const count = useRef(null)
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        markReady()
        setDone(true)
        return
      }

      if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
      lockScroll(true)

      const counter = { v: 0 }

      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false)
          setDone(true)
        },
      })

      tl.to(counter, {
        v: 100,
        duration: 1.7,
        ease: 'power3.inOut',
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .to('.pl-bar', { scaleX: 1, duration: 1.7, ease: 'power3.inOut' }, 0)
        // GSAP reads HIDDEN as a pixel offset and adds yPercent on top, so `y` has to be reset.
        .fromTo('.pl-word', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0.1)
        .to('.pl-word, .pl-meta', { yPercent: -110, opacity: 0, duration: 0.5, ease: 'power2.in', stagger: 0.04 })
        .add(() => {
          markReady()
          jumpToHash()
        }, '-=0.1')
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '<')
    },
    { scope: root }
  )

  if (done) return null

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-6 motion-reduce:hidden md:px-10 md:py-8"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-hidden="true"
    >
      <div className="pl-meta flex justify-between label">
        <span>Portfolio</span>
        <span>{year}</span>
      </div>

      <div className="overflow-hidden">
        <p className="pb-[0.12em] font-display text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          <span className="pl-word inline-block" style={HIDDEN}>Syed</span>{' '}
          <span className="pl-word inline-block text-violet-soft" style={HIDDEN}>Muhtasham</span>
        </p>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="pl-meta label">Full stack developer</span>
          <span
            ref={count}
            className="pl-meta font-display text-[clamp(3rem,10vw,8rem)] font-light leading-none tabular-nums tracking-[-0.04em]"
          >
            000
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div className="pl-bar h-full origin-left scale-x-0 bg-violet-soft" />
        </div>
      </div>
    </div>
  )
}
