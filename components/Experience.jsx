'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'
import { experience, yearsExperience } from '@/lib/data'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'
import { TECH } from './ui/TechIcon'

const EASE = [0.16, 1, 0.3, 1]

const fmtMonth = (ym) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

function period(job) {
  return `${fmtMonth(job.start)} – ${job.end ? fmtMonth(job.end) : 'Present'}`
}

function duration(job) {
  const [sy, sm] = job.start.split('-').map(Number)
  const now = new Date()
  const [ey, em] = job.end ? job.end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const months = (ey - sy) * 12 + (em - sm) + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

const list = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

function Panel({ job, index }) {
  return (
    <motion.div
      id="exp-panel"
      role="tabpanel"
      aria-labelledby={`exp-tab-${index}`}
      initial="hidden"
      animate="shown"
      exit="hidden"
      variants={{
        hidden: { opacity: 0, y: 12, filter: 'blur(6px)', transition: { duration: 0.2 } },
        shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE } },
      }}
      className="relative z-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet to-pink/70 text-2xl font-semibold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.9)]">
            {job.company[0]}
          </span>
          <div>
            <h3 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-[-0.035em]">
              {job.role}
            </h3>
            <p className="text-lg text-violet-soft">{job.company}</p>
          </div>
        </div>
        {!job.end && (
          <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-mono text-xs text-teal">
            Current role
          </span>
        )}
      </div>

      <div className="label mt-6 flex flex-wrap gap-x-5 gap-y-2">
        <span>{period(job)}</span>
        <span suppressHydrationWarning>{duration(job)}</span>
        <span>{job.location}</span>
        <span>{job.type}</span>
      </div>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/90">{job.summary}</p>

      {job.stats?.length > 0 && (
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {job.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-white/[0.02] p-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.04em]">{s.value}</dd>
              <dd aria-hidden="true" className="mt-1 text-sm text-mute">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <motion.ul variants={list} className="mt-8 space-y-3">
        {job.highlights.map((h) => (
          <motion.li key={h} variants={item} className="flex gap-3 leading-relaxed text-mute">
            <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-violet-soft" />
            {h}
          </motion.li>
        ))}
      </motion.ul>

      <div className="mt-8 border-t border-line pt-6">
        <p className="label">Stack</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {job.stack.map((key) => {
            const tech = TECH[key]
            if (!tech) return null
            const Icon = tech.icon
            return (
              <li
                key={key}
                style={{ '--brand': tech.color }}
                className="tech-tile flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-sm"
              >
                <Icon aria-hidden="true" className="size-4 text-mute" />
                {tech.label}
              </li>
            )
          })}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const root = useRef(null)
  const tabs = useRef([])
  const [active, setActive] = useState(0)
  const content = useRef(null)
  const [height, setHeight] = useState('auto')

  // Size the panel to the active role and animate between heights.
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    ro.observe(content.current)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.exp-reveal', {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.exp-body', start: 'top 80%', once: true },
      })
    },
    { scope: root }
  )

  function onKeyDown(e) {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    const next = (active + dir + experience.length) % experience.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section ref={root} id="experience" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="03" label="Experience" title={<>Where I&apos;ve <em>shipped</em></>} />
          <p className="max-w-sm leading-relaxed text-mute md:pb-3">
            {yearsExperience}+ years across product teams and an agency, from pixel-level UI work to
            owning features from the database up.
          </p>
        </div>

        <div className="exp-body mt-14 grid gap-5 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Roles"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="exp-reveal -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {experience.map((job, i) => (
              <button
                key={`${job.company}-${job.role}`}
                ref={(el) => (tabs.current[i] = el)}
                id={`exp-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={active === i ? 'exp-panel' : undefined}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`group relative w-[78vw] max-w-[300px] shrink-0 rounded-2xl border p-5 text-left transition-colors duration-300 lg:w-auto lg:max-w-none ${
                  active === i ? 'border-transparent' : 'border-line hover:border-line-strong hover:bg-white/[0.02]'
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="exp-active"
                    className="absolute inset-0 rounded-2xl border border-violet-soft/50 bg-gradient-to-br from-violet/20 to-violet/5"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="label relative block">{period(job)}</span>
                <span className={`relative mt-2 block text-lg font-semibold tracking-[-0.02em] transition-colors ${active === i ? 'text-fg' : 'text-mute group-hover:text-fg'}`}>
                  {job.role}
                </span>
                <span className="relative mt-0.5 flex items-center gap-2 text-sm text-mute">
                  {job.company}
                  {!job.end && <span className="size-1.5 rounded-full bg-teal animate-pulse-dot" />}
                </span>
              </button>
            ))}
          </div>

          <Spotlight className="exp-reveal card self-start p-7 md:p-10 lg:col-span-8">
            <motion.div
              animate={{ height }}
              transition={{ duration: 0.5, ease: EASE }}
              // Content below (the pinned projects) moved, so re-measure scroll positions.
              onAnimationComplete={() => ScrollTrigger.refresh()}
              className="overflow-hidden"
            >
              <div ref={content} className="pb-1">
                <AnimatePresence mode="wait" initial={false}>
                  <Panel key={active} job={experience[active]} index={active} />
                </AnimatePresence>
              </div>
            </motion.div>
          </Spotlight>
        </div>
      </div>
    </section>
  )
}
