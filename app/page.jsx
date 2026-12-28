import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Marquee from '@/components/Marquee'
import Stack from '@/components/Stack'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import { getYearsExperience } from '@/lib/data'

// Regenerate daily so the year, job durations and years of experience stay current.
export const revalidate = 86400

export default function Home() {
  const now = new Date()
  const years = getYearsExperience(now)
  const today = { year: now.getFullYear(), month: now.getMonth() + 1 }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About years={years} />
        <Marquee />
        <Stack />
        <Experience years={years} today={today} />
        <Projects />
      </main>
      <Contact year={today.year} />
    </>
  )
}
