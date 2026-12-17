import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const tryPlayWithSound = () => {
      if (video.ended) return
      video.muted = false
      video.play().catch(() => {
        // Browser blocked unmuted autoplay; play muted and unmute on first interaction
        video.muted = true
        video.play().catch(() => {})
      })
    }

    const unmuteOnInteract = () => {
      if (!video.ended) {
        video.muted = false
        if (video.paused) {
          video.play().catch(() => {})
        }
      }
      window.removeEventListener('pointerdown', unmuteOnInteract)
      window.removeEventListener('keydown', unmuteOnInteract)
    }

    window.addEventListener('pointerdown', unmuteOnInteract, { once: true })
    window.addEventListener('keydown', unmuteOnInteract, { once: true })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlayWithSound()
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
      window.removeEventListener('pointerdown', unmuteOnInteract)
      window.removeEventListener('keydown', unmuteOnInteract)
    }
  }, [])

  return (
    <section ref={sectionRef} className="hero" aria-label="We Promote Hero">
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
              autoPlay
              playsInline
              preload="auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
