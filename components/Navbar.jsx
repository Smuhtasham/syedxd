'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import AnchorLink from './ui/AnchorLink'
import LocalTime from './ui/LocalTime'
import Magnetic from './ui/Magnetic'
import Roll from './ui/Roll'
import { nav, site } from '@/lib/data'
import { lockScroll, onReady } from '@/lib/runtime'

const EASE = [0.76, 0, 0.24, 1]
const MENU_ORIGIN = 'at calc(100% - 2.6rem) 2.2rem'

export default function Navbar() {
  const [ready, setReady] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hovered, setHovered] = useState(null)
  const { scrollY } = useScroll()

  useEffect(() => onReady(() => setReady(true)), [])

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 200)
  })

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'top' ? '' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    const ids = ['top', ...nav.map((n) => n.id)]
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  function setMenu(next) {
    setOpen(next)
    lockScroll(next)
  }

  // Rotating a phone can switch to the desktop layout, which has no button to close the menu.
  useEffect(() => {
    if (!open) return
    const close = () => {
      setOpen(false)
      lockScroll(false)
    }
    const onKeyDown = (e) => e.key === 'Escape' && close()
    const desktop = window.matchMedia('(min-width: 768px)')
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const pill = hovered ?? active

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: '-110%' }}
        animate={{ y: !ready || (hidden && !open) ? '-110%' : '0%' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-x flex h-[4.4rem] items-center justify-between md:h-20">
          <AnchorLink
            href="#top"
            onClick={() => open && setMenu(false)}
            className="font-display text-xl font-semibold tracking-[-0.04em]"
            aria-label="Back to top"
          >
            syedxd<span className="text-violet-soft">.</span>
          </AnchorLink>

          <nav
            aria-label="Primary"
            className="hidden items-center rounded-full border border-line bg-ink/80 p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-sm md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {nav.map((item) => (
              <AnchorLink
                key={item.id}
                href={`#${item.id}`}
                onMouseEnter={() => setHovered(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                  pill === item.id ? 'text-fg' : 'text-mute'
                }`}
              >
                {pill === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </AnchorLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <span className="label flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-teal animate-pulse-dot" />
              <LocalTime />
            </span>
            <Magnetic>
              <a href={site.resume} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                <Roll>Résumé</Roll>
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMenu(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="relative size-11 rounded-full border border-line bg-ink/80 md:hidden"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition-transform duration-300 ${
                open ? 'rotate-45' : '-translate-y-[4px]'
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition-transform duration-300 ${
                open ? '-rotate-45' : 'translate-y-[4px]'
              }`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink md:hidden"
            initial={{ clipPath: `circle(0% ${MENU_ORIGIN})` }}
            animate={{ clipPath: `circle(150% ${MENU_ORIGIN})` }}
            exit={{ clipPath: `circle(0% ${MENU_ORIGIN})` }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <AnchorLink
                        href={`#${item.id}`}
                        onClick={() => setMenu(false)}
                        className="flex items-baseline gap-4 py-1.5 font-display text-[2.9rem] font-semibold leading-none tracking-[-0.04em]"
                      >
                        <span className="font-mono text-xs font-normal tracking-normal text-violet-soft">
                          0{i + 1}
                        </span>
                        {item.label}
                      </AnchorLink>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="space-y-6"
              >
                <a href={`mailto:${site.email}`} className="block text-lg text-fg">
                  {site.email}
                </a>
                <div className="label flex flex-wrap gap-x-6 gap-y-3">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-fg">
                      {s.label} ↗
                    </a>
                  ))}
                  <a href={site.resume} target="_blank" rel="noreferrer" className="hover:text-fg">
                    Résumé ↗
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
