import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Rocket } from 'lucide-react'

const HOLD_DURATION_MS = 3800

export default function HeroSection() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const introVideoRef = useRef(null)
  const rafRef = useRef(null)
  const holdStartRef = useRef(null)
  const [entered, setEntered] = useState(false)
  const [isHolding, setIsHolding] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)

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
    return () => window.removeEventListener('wheel', enterOnScroll)
  }, [entered])

  const completeLaunch = () => {
    cancelAnimationFrame(rafRef.current)
    setIsHolding(false)
    setHoldProgress(1)
    setEntered(true)
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.muted = false
    video.volume = 1
    video.play().catch(() => {})
  }

  const startHold = () => {
    if (entered) return
    setIsHolding(true)
    holdStartRef.current = performance.now()
    const introVid = introVideoRef.current
    if (introVid) {
      introVid.play().catch(() => {})
    }

    const tick = (now) => {
      const elapsed = now - holdStartRef.current
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS)
      setHoldProgress(pct)
      if (pct >= 1) {
        completeLaunch()
      } else {
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  const cancelHold = () => {
    if (entered) return
    cancelAnimationFrame(rafRef.current)
    setIsHolding(false)
    setHoldProgress(0)
    const introVid = introVideoRef.current
    if (introVid) {
      introVid.pause()
    }
  }

  const dashOffset = 226.2 * (1 - holdProgress)

  return (
    <section ref={sectionRef} className="hero" aria-label="We Promote Hero">
      {!entered && (
        <div
          className="enter-overlay enter-launch"
          onPointerDown={startHold}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          onContextMenu={(e) => e.preventDefault()}
        >
          <video
            ref={introVideoRef}
            className="enter-launch__video"
            src="/videos/intro-launch.mp4"
            muted
            playsInline
            preload="auto"
          />
          <div className="enter-launch__scrim" aria-hidden="true" />

          <div className="enter-launch__top">
            <h2 className="enter-overlay__title">
              We <span className="editorial-italic">Promote</span>
            </h2>
          </div>

          <div className="enter-launch__bottom">
            <div className={`hold-btn ${isHolding ? 'hold-btn--active' : ''}`}>
              <svg className="hold-btn__ring" viewBox="0 0 80 80" aria-hidden="true">
                <circle className="hold-btn__track" cx="40" cy="40" r="36" />
                <circle
                  className="hold-btn__progress"
                  cx="40"
                  cy="40"
                  r="36"
                  style={{ strokeDashoffset: dashOffset }}
                />
              </svg>
              <div className="hold-btn__core">
                <Rocket size={22} />
              </div>
            </div>
            <p className="enter-overlay__sub">Hold to Launch</p>
          </div>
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
