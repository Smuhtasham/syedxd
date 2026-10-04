'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { projects, site } from '@/lib/data'
import ProjectArt from './ProjectArt'
import Roll from './ui/Roll'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'
import Tilt from './ui/Tilt'

const pad = (n) => String(n).padStart(2, '0')
const github = site.socials.find((s) => s.label === 'GitHub')?.href

function ProjectCard({ project, index, total }) {
  const art = (
    <div className="work-art absolute -inset-x-[6%] inset-y-0 will-change-transform transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.05]">
      <ProjectArt kind={project.art} accent={project.accent} title={project.title} />
    </div>
  )

  return (
    <Tilt max={4} className="work-card shrink-0 rounded-[28px] md:h-[min(62vh,580px)] md:w-[min(80vw,1080px)]">
      <Spotlight
        as="article"
        color={project.accent}
        className="card group flex h-full flex-col overflow-hidden md:flex-row"
      >
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            data-cursor="Visit"
            aria-label={`Visit ${project.title}`}
            className="relative block aspect-[4/3] overflow-hidden md:aspect-auto md:h-full md:w-[58%]"
          >
            {art}
          </a>
        ) : (
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full md:w-[58%]">{art}</div>
        )}

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-8 p-6 md:p-9">
          <div>
            <div className="label flex items-center justify-between gap-4">
              <span className="shrink-0 whitespace-nowrap">
                <span style={{ color: project.accent }}>{pad(index + 1)}</span> / {pad(total)}
              </span>
              <span className="truncate">{project.kind}</span>
            </div>
            <h3 className="mt-6 text-[clamp(2.1rem,3.4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              {project.title}
            </h3>
            <p className="mt-4 leading-relaxed text-mute">{project.description}</p>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3 border-t border-line pt-5">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <Roll>Live site ↗</Roll>
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  <Roll>GitHub ↗</Roll>
                </a>
              )}
            </div>
          </div>
        </div>
      </Spotlight>
    </Tilt>
  )
}

export default function Projects() {
  const root = useRef(null)
  const viewport = useRef(null)
  const track = useRef(null)
  const counter = useRef(null)
  const bar = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const total = projects.length

      // Desktop: pin the section and scroll the cards sideways.
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const vp = viewport.current
        vp.style.overflow = 'hidden'
        const distance = () => track.current.scrollWidth - vp.clientWidth

        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              bar.current.style.transform = `scaleX(${self.progress})`
              counter.current.textContent = pad(Math.min(total, Math.floor(self.progress * total) + 1))
            },
          },
        })

        gsap.utils.toArray('.work-art').forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('.work-card'),
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          )
        })

        return () => { vp.style.overflow = '' }
      })

      // Mobile: cards rise in as they enter.
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.work-card').forEach((card) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          })
        })
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="work" className="relative py-28 md:flex md:h-svh md:flex-col md:justify-center md:py-0 md:pt-16">
      <div className="container-x flex items-end justify-between gap-6">
        <SectionHeading index="04" label="Selected work" title={<>Things I&apos;ve <em>built</em></>} />
        <div className="label hidden flex-col items-end gap-3 pb-3 md:flex">
          <span>
            <span ref={counter} className="text-fg">01</span> / {pad(projects.length)}
          </span>
          <span className="block h-px w-40 bg-line">
            <span ref={bar} className="block h-full origin-left bg-violet-soft" style={{ transform: 'scaleX(0)' }} />
          </span>
        </div>
      </div>

      <div ref={viewport} className="work-viewport mt-12 md:mt-10">
        <div
          ref={track}
          className="flex flex-col gap-6 px-5 md:w-max md:flex-row md:will-change-transform md:gap-8 md:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} total={projects.length} />
          ))}

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            data-cursor="GitHub"
            className="work-card group flex shrink-0 flex-col justify-between gap-10 rounded-[28px] border border-dashed border-line-strong p-8 transition-colors duration-500 hover:border-violet-soft hover:bg-violet/[0.06] md:h-[min(62vh,580px)] md:w-[min(34vw,420px)] md:p-10"
          >
            <span className="label">More on GitHub</span>
            <span className="text-[clamp(2.2rem,3.6vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              Explore the rest of my code
              <span className="ml-2 inline-block text-violet-soft transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2">↗</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
