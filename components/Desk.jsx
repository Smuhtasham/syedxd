'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { TbBulb, TbBulbOff } from 'react-icons/tb'
import { ScrollTrigger } from '@/lib/gsap'
import { desk } from '@/lib/data'
import Spotlight from './ui/Spotlight'

const DeskScene = dynamic(() => import('./three/DeskScene'), { ssr: false })

export default function Desk() {
  const root = useRef(null)
  const [near, setNear] = useState(false)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const [lamp, setLamp] = useState(false)
  const [failed, setFailed] = useState(false)

  const toggleLamp = useCallback(() => setLamp((on) => !on), [])
  const onError = useCallback(() => setFailed(true), [])
  const onReady = useCallback(() => {
    setReady(true)
    setLamp(true)
  }, [])

  // Removing the card moves everything below it, including the pinned project gallery.
  useEffect(() => {
    if (failed) ScrollTrigger.refresh()
  }, [failed])

  useEffect(() => {
    const nearby = new IntersectionObserver((entries) => {
      if (!entries.at(-1).isIntersecting) return
      setNear(true)
      nearby.disconnect()
    }, { rootMargin: '1200px 0px' })
    const visible = new IntersectionObserver((entries) => setActive(entries.at(-1).isIntersecting))
    nearby.observe(root.current)
    visible.observe(root.current)
    return () => {
      nearby.disconnect()
      visible.disconnect()
    }
  }, [])

  if (failed) return null

  return (
    <div ref={root} className="bento md:col-span-12">
      <Spotlight className="card h-[430px] overflow-hidden md:h-[540px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_70%,rgba(139,92,246,0.18),transparent)]" />
        <div
          role="img"
          aria-label={desk.alt}
          data-cursor="Drag"
          className={`absolute inset-0 transition-opacity duration-1000 ${ready ? '' : 'opacity-0'}`}
        >
          {near && (
            <DeskScene active={active} lamp={lamp} onToggleLamp={toggleLamp} onReady={onReady} onError={onError} />
          )}
        </div>

        <div className="pointer-events-none relative z-10 flex items-start justify-between gap-4 p-7 md:p-9">
          <div>
            <p className="label">{desk.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{desk.title}</p>
          </div>
          <button type="button" aria-pressed={lamp} onClick={toggleLamp} className="btn btn-ghost btn-sm pointer-events-auto shrink-0">
            {lamp ? <TbBulb aria-hidden="true" className="size-4 text-[#ffc98a]" /> : <TbBulbOff aria-hidden="true" className="size-4 text-mute" />}
            <span className="max-[359px]:sr-only">Lamp</span>
          </button>
        </div>
      </Spotlight>
    </div>
  )
}
