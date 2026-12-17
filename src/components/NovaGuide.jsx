import { useEffect, useState } from 'react'

const GUIDE_STAGES = [
  {
    id: 'top',
    side: 'hidden',
    title: 'Namaste!',
    text: 'Welcome to We Promote! Scroll down to see our clients & services.',
  },
  {
    id: 'about',
    side: 'right',
    title: 'Who We Are',
    text: 'We help businesses look better & work better across 5 countries.',
  },
  {
    id: 'work',
    side: 'left',
    title: 'Our Clients',
    text: "Let me show you who we've worked with — Jaquar, Artize, LG, Haldiram & 150+ more!",
  },
  {
    id: 'services',
    side: 'right',
    title: 'Our Services',
    text: 'Look! We do Website Development, SEO & Search Growth, Brand Authority & CRM!',
  },
  {
    id: 'industries',
    side: 'left',
    title: 'Social & Sectors',
    text: 'From Instagram & Facebook growth to Luxury, Bathware & Industrial scale!',
  },
  {
    id: 'process',
    side: 'right',
    title: 'Our Process',
    text: 'Scroll down — 4 structured phases from Discovery to Scale.',
  },
  {
    id: 'contact',
    side: 'left',
    title: "Let's Talk!",
    text: 'Ready to grow? Send your project brief right here.',
  },
]

export default function NovaGuide() {
  const [activeStage, setActiveStage] = useState(GUIDE_STAGES[0])

  useEffect(() => {
    const elements = GUIDE_STAGES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const found = GUIDE_STAGES.find((s) => s.id === visible[0].target.id)
          if (found) setActiveStage(found)
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  if (activeStage.side === 'hidden') return null

  return (
    <aside
      className={`nova-guide nova-guide--${activeStage.side}`}
      aria-live="polite"
      aria-label="Nova interactive guide"
    >
      <div className="nova-guide__bubble">
        <span className="nova-guide__tag">NOVA · {activeStage.title}</span>
        <p className="nova-guide__text">{activeStage.text}</p>
      </div>

      <div className="nova-guide__avatar">
        <video
          src="/hero-welcome.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
      </div>
    </aside>
  )
}
