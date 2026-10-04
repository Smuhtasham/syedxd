'use client'

import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'

// Characters rise out of masked lines when the element scrolls into view.
export default function SplitReveal({
  as: Tag = 'h2',
  children,
  className = '',
  delay = 0,
  stagger = 0.016,
  start = 'top 85%',
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      SplitText.create(ref.current, {
        type: 'lines,words,chars',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 115,
            duration: 1,
            ease: 'expo.out',
            stagger,
            delay,
            scrollTrigger: { trigger: ref.current, start, once: true },
          }),
      })
    },
    { scope: ref }
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
