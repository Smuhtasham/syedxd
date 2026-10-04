'use client'

import dynamic from 'next/dynamic'
import { useCallback, useRef, useState } from 'react'
import { TbArrowDownRight } from 'react-icons/tb'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { heroState, onReady, prefersReducedMotion } from '@/lib/runtime'
import { site } from '@/lib/data'
import AnchorLink from './ui/AnchorLink'
import LocalTime from './ui/LocalTime'
import Magnetic from './ui/Magnetic'
import Roll from './ui/Roll'
import VariableProximity from './ui/VariableProximity'

const StackScene = dynamic(() => import('./three/StackScene'), { ssr: false })

export default function Hero() {
  const root = useRef(null)
  const role = useRef(null)
  const [layer, setLayer] = useState(null)
  const onLayerHover = useCallback((l) => setLayer(l), [])

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => { heroState.progress = self.progress },
      })

      if (prefersReducedMotion()) return

      const intro = gsap
        .timeline({ paused: true })
        .from('.hero-name [data-char]', { yPercent: 120, duration: 1.4, ease: 'expo.out', stagger: 0.04 }, 0)
        .from('.hero-fade', { y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, 0.35)
        .from('.hero-canvas', { opacity: 0, scale: 0.9, duration: 1.8, ease: 'expo.out' }, 0.15)

      // Cycle the role line with a scramble effect.
      const roles = site.roles
      const cycle = gsap.timeline({ paused: true, repeat: -1 })
      roles.forEach((_, i) => {
        cycle.to(role.current, {
          duration: 1.2,
          scrambleText: { text: roles[(i + 1) % roles.length], chars: 'lowerCase', speed: 0.45 },
        }, '+=2.4')
      })

      gsap.to('.hero-content', {
        yPercent: -12,
        opacity: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      return onReady(() => {
        intro.play()
        cycle.play()
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="top" className="relative h-svh min-h-[700px] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] -top-[22%] size-[78vmax] rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.24),transparent)]"
      />

      <div className="hero-canvas absolute inset-0 isolate">
        <StackScene eventSource={root} onHover={onLayerHover} />
      </div>

      <div className="hero-content container-x relative z-10 will-change-transform flex h-full flex-col justify-end pb-6 md:pb-9">
        <div className="hero-fade inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-ink/70 py-1.5 pl-2.5 pr-4 text-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60" />
            <span className="relative size-2 rounded-full bg-teal" />
          </span>
          <span className="text-mute">
            Currently <span className="text-fg">{site.currently.role}</span> at{' '}
            <span className="text-fg">{site.currently.company}</span>
          </span>
        </div>

        <h1
          aria-label={site.shortName}
          className="hero-name mt-6 font-display text-[clamp(3.1rem,8.2vw,8.25rem)] leading-[0.9] tracking-[-0.055em]"
        >
          <span className="block overflow-clip pb-[0.06em] text-mute">
            <VariableProximity text="Syed" from={250} to={900} radius={260} />
          </span>
          <span className="block overflow-clip pb-[0.06em]">
            <VariableProximity text="Muhtasham" from={600} to={900} radius={260} />
          </span>
        </h1>

        <p className="hero-fade mt-5 flex items-center gap-2.5 font-mono text-sm md:text-base">
          <span className="text-violet-soft">~/</span>
          <span ref={role} className="text-fg">{site.roles[0]}</span>
          <span aria-hidden="true" className="inline-block h-[1.1em] w-[0.55em] bg-violet-soft animate-blink" />
        </p>

        <div className="mt-6 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-md text-lg leading-relaxed text-mute md:text-xl">
            I build <em className="text-fg">end-to-end</em> web products: the interface you touch,
            the API behind it and the data underneath.
          </p>
          <div className="hero-fade flex flex-wrap items-center gap-3">
            <Magnetic>
              <AnchorLink href="#work" className="btn btn-primary group">
                <Roll>See my work</Roll>
                <TbArrowDownRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-[-45deg]" />
              </AnchorLink>
            </Magnetic>
            <Magnetic>
              <AnchorLink href="#contact" className="btn btn-ghost group">
                <Roll>Get in touch</Roll>
              </AnchorLink>
            </Magnetic>
          </div>
        </div>

        <div className="hero-fade label mt-9 grid grid-cols-2 items-center gap-4 border-t border-line pt-5 md:grid-cols-3">
          <span>
            {site.location.split(',')[0]}, PK · <LocalTime className="text-fg" />
          </span>
          <span className="hidden text-center md:block" aria-live="polite">
            {layer ? (
              <>
                <span style={{ color: layer.color }}>{layer.label}</span> layer · click to explore
              </>
            ) : (
              'Hover the stack ↗'
            )}
          </span>
          <span className="flex items-center justify-end gap-3">
            Scroll
            <span className="relative h-8 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-violet-soft animate-scroll-line" />
            </span>
          </span>
        </div>
      </div>
    </section>
  )
}
