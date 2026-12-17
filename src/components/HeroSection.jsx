import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Volume2 } from 'lucide-react'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video || !entered) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.ended) {
            video.play().catch(() => {})
          }
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [entered])

  useEffect(() => {
    if (entered) return
    const enterOnScroll = () => {
      setEntered(true)
      const video = videoRef.current
      if (!video) return
      video.muted = true
      video.play().catch(() => {})
    }
    window.addEventListener('wheel', enterOnScroll, { once: true, passive: true })
    window.addEventListener('touchmove', enterOnScroll, { once: true, passive: true })
    return () => {
      window.removeEventListener('wheel', enterOnScroll)
      window.removeEventListener('touchmove', enterOnScroll)
    }
  }, [entered])

  const handleEnter = () => {
    setEntered(true)
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.muted = false
    video.volume = 1
    video.play().catch(() => {})
  }

  return (
    <section ref={sectionRef} className="hero" aria-label="We Promote Hero">
      {!entered && (
        <div
          className="enter-overlay"
          role="button"
          tabIndex={0}
          aria-label="Tap anywhere to enter We Promote"
          onClick={handleEnter}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleEnter()
          }}
        >
          <div className="enter-touch">
            <span className="enter-touch__ring enter-touch__ring--1" aria-hidden="true" />
            <span className="enter-touch__ring enter-touch__ring--2" aria-hidden="true" />
            <div className="enter-touch__core">
              <Volume2 size={24} />
            </div>
          </div>
          <h2 className="enter-overlay__title" aria-label="We Promote">
            {'We Promote'.split('').map((char, idx) => (
              <span
                key={idx}
                className={`enter-letter ${idx >= 3 ? 'editorial-italic' : ''}`}
                style={{ animationDelay: `${idx * 0.065}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          <p className="enter-overlay__sub">Tap to enter</p>
        </div>
      )}

      <div className="hero__ambient" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>Namaste! We Promote mein aapka swagat hai</span>
          </div>

          <h1 className="hero__title">
            We make brands{' '}
            <span className="hero__title-serif">impossible</span>{' '}
            <span className="hero__title-highlight">to ignore.</span>
          </h1>

          <p className="hero__subtitle">
            A <strong>Brand Authority House</strong> helping ambitious businesses{' '}
            <em>look better</em> through high-craft digital authority and{' '}
            <em>work better</em> with connected business systems.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn-primary">
              <span>Start a Project</span>
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero__metrics">
            <div>
              <div className="metric__value">150+</div>
              <div className="metric__label">Brands Worldwide</div>
            </div>
            <div>
              <div className="metric__value">5</div>
              <div className="metric__label">Countries Served</div>
            </div>
            <div>
              <div className="metric__value">4–5+ Yrs</div>
              <div className="metric__label">Partner Retainers</div>
            </div>
          </div>
        </div>

        <div className="hero__stage">
          <div className="hero__video-frame">
            <video
              ref={videoRef}
              className="hero__video"
              src="/hero-welcome.mp4"
              playsInline
              preload="auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
