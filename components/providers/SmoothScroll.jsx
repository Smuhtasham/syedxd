'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { isReady, onReady, prefersReducedMotion, setLenis } from '@/lib/runtime'

// Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function SmoothScroll() {
  useEffect(() => {
    const offReady = onReady(() => ScrollTrigger.refresh())
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    if (prefersReducedMotion()) return offReady

    const lenis = new Lenis({ autoRaf: false, lerp: 0.12, wheelMultiplier: 1 })
    setLenis(lenis)
    if (!isReady()) lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      offReady()
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return null
}
