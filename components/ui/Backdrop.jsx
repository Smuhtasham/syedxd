'use client'

import { useEffect, useRef } from 'react'

const LENS = 220 // radius of the lit area around the cursor

// Fixed page backdrop: drifting aurora and a dot grid that lights up around the cursor.
// The lit area is a "lens" moved with transforms only (no repaints): the lens follows
// the cursor while its inner dot layer moves the opposite way to stay aligned with the grid.
export default function Backdrop() {
  const lens = useRef(null)
  const inner = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    let x = 0
    let y = 0
    const apply = () => {
      raf = 0
      lens.current.style.transform = `translate3d(${x - LENS}px, ${y - LENS}px, 0)`
      inner.current.style.transform = `translate3d(${LENS - x}px, ${LENS - y}px, 0)`
      lens.current.style.opacity = '1'
    }
    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="backdrop" aria-hidden="true">
      <div
        className="backdrop-aurora animate-aurora-a"
        style={{ left: '-18vw', top: '-30vh', width: '62vw', height: '62vw', background: 'radial-gradient(closest-side, rgb(139 92 246 / 0.32), transparent)' }}
      />
      <div
        className="backdrop-aurora animate-aurora-b"
        style={{ right: '-22vw', top: '20vh', width: '55vw', height: '55vw', background: 'radial-gradient(closest-side, rgb(94 234 212 / 0.11), transparent)' }}
      />
      <div
        className="backdrop-aurora animate-aurora-a"
        style={{ left: '20vw', bottom: '-35vh', width: '50vw', height: '50vw', background: 'radial-gradient(closest-side, rgb(240 171 252 / 0.10), transparent)', animationDelay: '-9s' }}
      />
      <div className="backdrop-dots" />
      <div ref={lens} className="backdrop-lens" style={{ width: LENS * 2, height: LENS * 2 }}>
        <div ref={inner} className="backdrop-lens-dots" />
      </div>
    </div>
  )
}
