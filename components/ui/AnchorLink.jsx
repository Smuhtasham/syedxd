'use client'

import { scrollToTarget } from '@/lib/runtime'

// In-page link that scrolls through Lenis instead of jumping.
export default function AnchorLink({ href, onClick, children, ...props }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault()
        onClick?.(e)
        scrollToTarget(href)
        history.replaceState(null, '', href === '#top' ? location.pathname : href)
      }}
      {...props}
    >
      {children}
    </a>
  )
}
