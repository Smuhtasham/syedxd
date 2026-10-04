'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/runtime'
import { site } from '@/lib/data'
import AnchorLink from './ui/AnchorLink'
import LocalTime from './ui/LocalTime'
import Magnetic from './ui/Magnetic'
import SectionHeading from './ui/SectionHeading'
import SplitReveal from './ui/SplitReveal'
import VariableProximity from './ui/VariableProximity'

export default function Contact() {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.contact-fade', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact-body', start: 'top 85%', once: true },
      })
      gsap.fromTo(
        '.contact-wordmark',
        { yPercent: 55 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.contact-wordmark-wrap', start: 'top bottom', end: 'bottom bottom', scrub: true },
        }
      )
    },
    { scope: root }
  )

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <footer ref={root} id="contact" className="relative overflow-hidden pt-28 md:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] bg-[radial-gradient(60%_55%_at_50%_100%,rgba(139,92,246,0.2),transparent)]"
      />

      <div className="container-x relative">
        <SectionHeading index="05" label="Contact" />
        <SplitReveal
          as="h2"
          className="mt-8 text-[clamp(3.2rem,10vw,10rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
        >
          Let&apos;s build something <em className="text-violet-soft">real.</em>
        </SplitReveal>

        <div className="contact-body mt-14 grid items-end gap-12 md:mt-20 md:grid-cols-12">
          <div className="space-y-7 md:col-span-8">
            <p className="contact-fade max-w-md text-lg leading-relaxed text-mute">
              Have a product to build, a role to fill or just want to talk shop? My inbox is open.
            </p>
            <div className="contact-fade flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="break-all font-display text-[clamp(1.5rem,3.3vw,2.75rem)] font-medium tracking-[-0.03em] underline decoration-line-strong decoration-1 underline-offset-[10px] transition-colors duration-300 hover:text-violet-soft hover:decoration-violet-soft"
              >
                {site.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-ghost btn-sm">
                <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="contact-fade flex md:col-span-4 md:justify-end">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${site.email}`}
                data-cursor="Write"
                className="group relative flex size-40 items-center justify-center overflow-hidden rounded-full bg-violet text-white md:size-52"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-violet-soft transition-[scale] duration-500 ease-out-expo group-hover:scale-100" />
                <span className="relative font-display text-lg font-medium md:text-xl">Say hello ↗</span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-10 border-t border-line py-12 md:grid-cols-4">
          <div>
            <p className="label">Socials</p>
            <ul className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-violet-soft">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Phone</p>
            <a href={site.phoneHref} className="mt-4 block transition-colors hover:text-violet-soft">
              {site.phone}
            </a>
          </div>
          <div>
            <p className="label">Local time</p>
            <p className="mt-4">
              <LocalTime />
            </p>
            <p className="text-sm text-mute">{site.location}</p>
          </div>
          <div>
            <p className="label">Résumé</p>
            <a href={site.resume} target="_blank" rel="noreferrer" className="mt-4 block transition-colors hover:text-violet-soft">
              Download PDF ↗
            </a>
          </div>
        </div>
      </div>

      <div className="contact-wordmark-wrap relative overflow-hidden">
        <p
          aria-hidden="true"
          className="contact-wordmark select-none will-change-transform whitespace-nowrap text-center text-[19.5vw] leading-[0.8] tracking-[-0.06em] text-violet-pale [mask-image:linear-gradient(to_bottom,#000_35%,rgb(0_0_0/0.25))]"
        >
          <VariableProximity text="Muhtasham" from={200} to={900} radius={320} />
        </p>
      </div>

      <div className="container-x relative">
        <div className="label flex flex-col gap-3 border-t border-line py-6 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with Next.js, Three.js &amp; GSAP</span>
        <AnchorLink href="#top" className="transition-colors hover:text-fg">
          Back to top ↑
          </AnchorLink>
        </div>
      </div>
    </footer>
  )
}
