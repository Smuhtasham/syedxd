'use client'

import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'
import { layers } from '@/lib/data'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'
import { TECH } from './ui/TechIcon'

const STICKY_TOP_VH = 13
const STICKY_STEP_PX = 28

function LayerGlyph({ active, accent }) {
  return (
    <span aria-hidden="true" className="flex flex-col gap-[3px]">
      {layers.map((l, i) => (
        <span
          key={l.key}
          className="block h-[3px] w-5 rounded-full"
          style={{ background: i === active ? accent : 'rgb(255 255 255 / 0.15)' }}
        />
      ))}
    </span>
  )
}

export default function Stack() {
  const root = useRef(null)

  // Lets a card taller than the screen stick by its bottom edge, so all of it can be scrolled into view.
  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => target.style.setProperty('--card-h', `${target.offsetHeight}px`))
    })
    root.current.querySelectorAll('.layer-card').forEach((card) => ro.observe(card))
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const cards = gsap.utils.toArray('.layer-card')

      cards.forEach((card, i) => {
        gsap.from(card.querySelectorAll('.tech-item'), {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.035,
          clearProps: 'transform', // a leftover inline transform blocks the hover lift
          scrollTrigger: { trigger: card, start: 'top 70%', once: true },
        })

        const next = cards[i + 1]
        if (!next) return
        // Push the card back as the next one slides over it.
        const scrollTrigger = {
          trigger: next,
          start: 'top bottom',
          end: () => `top ${getComputedStyle(next).top}`,
          scrub: true,
          invalidateOnRefresh: true,
        }
        gsap.to(card.querySelector('.layer-inner'), { scale: 0.93, ease: 'none', scrollTrigger })
        gsap.to(card.querySelector('.layer-shade'), { opacity: 0.65, ease: 'none', scrollTrigger })
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="stack" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="02"
            label="Stack"
            title={<>Comfortable at <em>every</em> layer</>}
          />
          <p className="max-w-sm text-mute md:pb-3">
            Frontend roots, full-stack reach. The tools I use at each layer of a product, from the UI down to storage and deploys.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          {layers.map((layer, i) => (
            <div
              key={layer.key}
              className="layer-card sticky mb-[8vh] last:mb-0"
              style={{ top: `min(${STICKY_TOP_VH}vh + ${i * STICKY_STEP_PX}px, 100svh - var(--card-h, 0px) - 1rem)` }}
            >
              <Spotlight as="article" color={layer.accent} className="layer-inner card origin-top overflow-hidden will-change-transform">
                <div
                  aria-hidden="true"
                  className="absolute -right-40 -top-40 size-[34rem] rounded-full opacity-25"
                  style={{ background: `radial-gradient(closest-side, ${layer.accent}, transparent)` }}
                />
                <div className="relative z-10 grid min-h-[min(68vh,560px)] gap-10 p-7 md:grid-cols-12 md:p-12">
                  <div className="flex flex-col justify-between gap-8 md:col-span-5">
                    <div>
                      <p className="label flex items-center gap-3">
                        <LayerGlyph active={i} accent={layer.accent} />
                        <span style={{ color: layer.accent }}>0{i + 1}</span>
                        <span>/ 0{layers.length}</span>
                      </p>
                      <h3 className="mt-6 font-display text-[clamp(3.25rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
                        {layer.name}
                      </h3>
                      <p className="mt-3 text-xl md:text-2xl">
                        <em>{layer.tagline}</em>
                      </p>
                    </div>
                    <p className="max-w-md leading-relaxed text-mute">{layer.description}</p>
                  </div>

                  <ul className="grid grid-cols-2 content-start gap-2 md:col-span-7 md:gap-2.5 lg:grid-cols-3">
                    {layer.tech.map((key) => {
                      const tech = TECH[key]
                      if (!tech) return null
                      const Icon = tech.icon
                      return (
                        <li
                          key={key}
                          style={{ '--brand': tech.color }}
                          className="tech-item tech-tile flex items-center gap-2.5 rounded-2xl border border-line bg-white/[0.02] px-3 py-3 text-[13px] leading-tight md:gap-3 md:px-4 md:py-3.5 md:text-sm"
                        >
                          <Icon aria-hidden="true" className="size-[18px] shrink-0 text-mute" />
                          {tech.label}
                        </li>
                      )
                    })}
                  </ul>
                </div>
                <span
                  aria-hidden="true"
                  className="outline-text pointer-events-none absolute -bottom-[0.2em] right-6 hidden font-display text-[clamp(9rem,17vw,17rem)] font-semibold leading-none tracking-[-0.04em] md:block"
                >
                  0{i + 1}
                </span>
                <div className="layer-shade pointer-events-none absolute inset-0 z-20 bg-ink opacity-0 will-change-[opacity]" />
              </Spotlight>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
