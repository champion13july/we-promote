import { useEffect, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import BrandPillarsSection from './components/BrandPillarsSection'
import WorkAndBrandsSection from './components/WorkAndBrandsSection'
import ServicesAndIndustriesSection from './components/ServicesAndIndustriesSection'
import ProcessSection from './components/ProcessSection'
import ContactAndFooterSection from './components/ContactAndFooterSection'
import NovaGuide from './components/NovaGuide'

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app">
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
