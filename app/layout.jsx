import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import 'lenis/dist/lenis.css'
import './globals.css'
import SmoothScroll from '@/components/providers/SmoothScroll'
import Preloader from '@/components/Preloader'
import Backdrop from '@/components/ui/Backdrop'
import Cursor from '@/components/ui/Cursor'
import { site } from '@/lib/data'

const sans = Geist({
  subsets: ['latin'],
  variable: '--ff-sans',
  display: 'swap',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--ff-serif',
  weight: '400',
  style: ['italic'],
  display: 'swap',
})

const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--ff-mono',
  display: 'swap',
})

const title = `${site.name} | ${site.role}`
const description =
  'Full stack developer in Faisalabad, Pakistan, building end-to-end web products with React, Next.js, Node.js, Express and MongoDB.'

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    'Full Stack Developer', 'MERN Stack Developer', 'Next.js Developer',
    'React Developer', 'Node.js', 'Faisalabad', 'Pakistan', site.name,
  ],
  openGraph: {
    type: 'website',
    url: site.url,
    title,
    description,
    siteName: site.name,
  },
  twitter: { card: 'summary_large_image', title, description },
  icons: { icon: '/favicon.ico', apple: '/logo192.png' },
  manifest: '/manifest.json',
}

export const viewport = {
  themeColor: '#07060b',
  colorScheme: 'dark',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{'.preloader{display:none!important}'}</style>
        </noscript>
        <Backdrop />
        <SmoothScroll />
        <Preloader year={new Date().getFullYear()} />
        <Cursor />
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  )
}
