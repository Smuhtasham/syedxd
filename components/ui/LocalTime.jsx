'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/data'

export default function LocalTime({ className = '' }) {
  const [time, setTime] = useState(null)

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: site.timeZone,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={`tabular-nums ${className}`} suppressHydrationWarning>
      {time ?? '--:--'} PKT
    </span>
  )
}
