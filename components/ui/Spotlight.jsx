'use client'

import { useRef } from 'react'

const hexToTriplet = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

// A surface whose glow and border light follow the cursor (styles in globals.css).
// The element's box is measured at most every 150ms, not on every move.
export default function Spotlight({ as: Tag = 'div', color, className = '', style, children, ...props }) {
  const ref = useRef(null)
  const box = useRef({ left: 0, top: 0, at: 0 })

  function onPointerMove(e) {
    const now = e.timeStamp
    if (now - box.current.at > 150) {
      const r = ref.current.getBoundingClientRect()
      box.current = { left: r.left, top: r.top, at: now }
    }
    ref.current.style.setProperty('--x', `${e.clientX - box.current.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - box.current.top}px`)
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerEnter={() => { box.current.at = 0 }}
      className={`spotlight ${className}`}
      style={color ? { '--spot': hexToTriplet(color), ...style } : style}
      {...props}
    >
      {children}
    </Tag>
  )
}
