'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'
import { about, site } from '@/lib/data'
import Desk from './Desk'
import Globe from './ui/Globe'
import LocalTime from './ui/LocalTime'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'
import Tilt from './ui/Tilt'

// Where clients are: the Bay Area (Vigorant) and Bristol (freelance).
const CLIENT_PLACES = [
  [37.7749, -122.4194],
  [51.4545, -2.5879],
]

const CODE = [
  [['k', 'const'], ['v', ' syed'], ['p', ' = {']],
  [['p', '  role: '], ['s', "'Full Stack Developer'"], ['p', ',']],
  [['p', '  company: '], ['s', "'Vigorant'"], ['p', ',']],
  [['p', '  stack: ['], ['s', "'Next.js'"], ['p', ', '], ['s', "'Node'"], ['p', ', '], ['s', "'Postgres'"], ['p', '],']],
  [['p', '  cms: ['], ['s', "'Strapi'"], ['p', ', '], ['s', "'Payload'"], ['p', '],']],
  [['p', '  shipping: '], ['k', 'true'], ['p', ',']],
  [['p', '}']],
]
const TOKEN = { k: 'text-pink', v: 'text-violet-pale', s: 'text-teal', p: 'text-mute' }

export default function About({ years }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      SplitText.create('.about-statement', {
        type: 'words',
        onSplit: (self) =>
          gsap.fromTo(
            self.words,
            { opacity: 0.15 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 50%', scrub: true },
            }
          ),
      })

      gsap.from('.bento', {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.about-grid', start: 'top 82%', once: true },
      })

      // Type the code card out.
      const code = SplitText.create('.code-body', { type: 'chars' })
      gsap.from(code.chars, {
        opacity: 0,
        duration: 0.01,
        stagger: 0.012,
        ease: 'none',
        scrollTrigger: { trigger: '.code-body', start: 'top 85%', once: true },
      })

      gsap.utils.toArray('.stat-value').forEach((el) => {
        const counter = { v: 0 }
        el.textContent = '0'
        gsap.to(counter, {
          v: Number(el.dataset.value),
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = Math.round(counter.v).toLocaleString('en-US') },
        })
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="about" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="01" label="About" />

        <div className="about-grid mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          {/* Statement */}
          <Spotlight className="bento card flex flex-col justify-between gap-10 p-7 md:col-span-8 md:p-10">
            <p className="about-statement relative z-10 text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              {about.statement}
            </p>
            <div className="relative z-10 grid gap-5 text-mute md:grid-cols-2">
              {about.detail.map((p) => (
                <p key={p} className="leading-relaxed">{p}</p>
              ))}
            </div>
          </Spotlight>

          {/* Portrait */}
          <Tilt className="bento min-h-[420px] rounded-[28px] md:col-span-4" max={8}>
            <figure className="card group relative h-full overflow-hidden">
              <Image
                src="/profile.png"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="scale-[1.45] object-cover object-[50%_42%] grayscale transition-[filter,scale] duration-700 group-hover:scale-[1.52] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <span>
                  <span className="block text-lg font-semibold">{site.shortName}</span>
                  <span className="label">{site.role}</span>
                </span>
              </figcaption>
            </figure>
          </Tilt>

          {/* Stats */}
          <Spotlight className="bento card grid grid-cols-3 gap-4 p-7 md:col-span-7 md:p-9">
            {about.stats.map(({ value = years, suffix, label }) => (
              <div key={label} className="relative z-10 flex flex-col justify-between gap-6">
                <p className="text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.05em]">
                  <span className="stat-value tabular-nums" data-value={value}>
                    {value.toLocaleString('en-US')}
                  </span>
                  <span className="text-gradient">{suffix}</span>
                </p>
                <p className="text-sm leading-snug text-mute">{label}</p>
              </div>
            ))}
          </Spotlight>

          {/* Globe */}
          <Spotlight color="#5eead4" className="bento card flex flex-col overflow-hidden p-7 md:col-span-5 md:row-span-2 md:p-9">
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="label">Based in</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{site.location}</p>
              </div>
              <p className="label text-right">
                <LocalTime className="text-fg" />
              </p>
            </div>
            <div className="relative z-10 flex flex-1 items-center justify-center py-6">
              <Globe home={site.coords} places={CLIENT_PLACES} className="mx-auto max-w-[380px]" />
            </div>
            <p className="label relative z-10 flex items-center gap-2">
              <span className="size-1.5 shrink-0 rounded-full bg-teal" />
              Working remotely with clients in California and Bristol
            </p>
          </Spotlight>

          {/* Code */}
          <Spotlight className="bento card overflow-hidden md:col-span-7">
            <div className="relative z-10 flex items-center gap-1.5 border-b border-line px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
              <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
              <span className="size-2.5 rounded-full bg-[#28c840]/80" />
              <span className="label ml-3 normal-case tracking-normal">about.ts</span>
            </div>
            <pre className="relative z-10 overflow-x-auto p-6 font-mono text-[13px] leading-7 md:p-8 md:text-sm">
              <code className="code-body">
                {CODE.map((line, i) => (
                  <span key={i} className="block">
                    <span className="mr-5 inline-block w-4 select-none text-right text-dim">{i + 1}</span>
                    {line.map(([t, text], j) => (
                      <span key={j} className={TOKEN[t]}>{text}</span>
                    ))}
                  </span>
                ))}
              </code>
              <span aria-hidden="true" className="ml-9 inline-block h-4 w-2 translate-y-0.5 bg-violet-soft animate-blink" />
            </pre>
          </Spotlight>

          <Desk />

          {/* Education */}
          <Spotlight className="bento card grid gap-6 p-7 md:col-span-12 md:grid-cols-[180px_1fr_1fr] md:items-center md:p-9">
            <p className="label relative z-10">Education</p>
            {about.education.map((edu) => (
              <div key={edu.degree} className="relative z-10">
                <p className="text-lg font-semibold tracking-[-0.02em]">{edu.degree}</p>
                <p className="text-mute">{edu.school}</p>
                <p className="mt-2 font-mono text-xs text-mute">
                  <span className="text-violet-soft">{edu.note}</span> · {edu.period}
                </p>
              </div>
            ))}
          </Spotlight>
        </div>
      </div>
    </section>
  )
}
