import { ImageResponse } from 'next/og'
import { site } from '@/lib/data'

export const alt = `${site.name}, ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: 'radial-gradient(80% 90% at 85% 0%, rgba(139,92,246,0.35), #07060b 60%)',
          color: '#eeecf5',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', color: '#a78bfa' }}>
          {`${site.role} · ${site.location}`}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 132, fontWeight: 700, lineHeight: 0.9, letterSpacing: -6 }}>
          <span>Syed</span>
          <span>Muhtasham</span>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#9a96ad' }}>
          React · Next.js · Node.js · Express · MongoDB
        </div>
      </div>
    ),
    size
  )
}
