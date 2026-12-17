import { useEffect, useRef, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import BrandPillarsSection from './components/BrandPillarsSection'
import WorkAndBrandsSection from './components/WorkAndBrandsSection'
import ServicesAndIndustriesSection from './components/ServicesAndIndustriesSection'
import ProcessSection from './components/ProcessSection'
import ContactAndFooterSection from './components/ContactAndFooterSection'
import NovaGuide from './components/NovaGuide'
import ScrollCanvasStage from './components/ScrollCanvasStage'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        if (progressRef.current) {
          const max = document.documentElement.scrollHeight - window.innerHeight
          const pct = max > 0 ? Math.min(1, y / max) : 0
          progressRef.current.style.transform = `scaleX(${pct})`
        }
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section')
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress__bar" />
      </div>
      <ScrollCanvasStage />
      <Navbar scrolled={scrolled} />
      <main id="top">
        <HeroSection />
        <BrandPillarsSection />
        <WorkAndBrandsSection />
        <ServicesAndIndustriesSection />
        <ProcessSection />
        <ContactAndFooterSection />
      </main>
      <NovaGuide />
      <SpeedInsights />
    </div>
  )
}
