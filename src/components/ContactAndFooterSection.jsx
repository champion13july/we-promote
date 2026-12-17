import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Calendar, Check, Mail } from 'lucide-react'
import { BUSINESS_STAGES, CALL_SLOTS, CONTACT_OBJECTIVES } from '../data/siteData'

export default function ContactAndFooterSection() {
  const [selectedObjectives, setSelectedObjectives] = useState([
    CONTACT_OBJECTIVES[0],
  ])
  const [stage, setStage] = useState(BUSINESS_STAGES[1])
  const [slot, setSlot] = useState(CALL_SLOTS[0].time)
  const [submitted, setSubmitted] = useState(false)
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const toggleObjective = (item) => {
    setSelectedObjectives((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section
        ref={sectionRef}
        id="contact"
        className="section section--bordered section--video section--video-light"
      >
        <div className="section-video-bg" aria-hidden="true">
          <video
            ref={videoRef}
            className="section-video-bg__media"
            src="/videos/contact.mp4"
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="section-video-bg__scrim" />
        </div>
        <div className="container section-video-content">
          <div className="contact-grid">
            <div className="contact-intro">
              <span className="eyebrow-mono">Start a Conversation</span>
              <h2 className="editorial-heading">
                Let&apos;s build the authority{' '}
                <span className="editorial-italic">your next chapter deserves.</span>
              </h2>
              <p className="pillars-lead" style={{ marginTop: '1rem' }}>
                Tell us what you&apos;re looking to improve, and we&apos;ll map out
                your strategic roadmap across brand authority and business
                systems.
              </p>

              <div className="contact-direct">
                <a href="mailto:info@wepromoteindia.com" className="contact-mail">
                  <Mail size={16} />
                  <span>info@wepromoteindia.com</span>
                </a>
                <div className="contact-regions">
                  India · USA · Canada · Australia · UAE
                </div>
              </div>
            </div>

            <div className="contact-card">
              {submitted ? (
                <div className="contact-success">
                  <span className="eyebrow-mono">Enquiry Received</span>
                  <h3 className="tab-panel__title" style={{ marginTop: '0.5rem' }}>
                    Dhanyavaad! We&apos;ve received your brief.
                  </h3>
                  <p className="tab-panel__desc">
                    Our strategy team will review your details and confirm your
                    conversation for <strong>{slot}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name</label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Your name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Work Email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="company">Company / Brand</label>
                      <input
                        id="company"
                        type="text"
                        required
                        placeholder="Brand name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="role">Your Role</label>
                      <input
                        id="role"
                        type="text"
                        placeholder="Founder, Director, Marketing"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>What are you looking to improve?</label>
                    <div className="chip-select-group">
                      {CONTACT_OBJECTIVES.map((item) => {
                        const active = selectedObjectives.includes(item)
                        return (
                          <button
                            key={item}
                            type="button"
                            className={`chip-select ${active ? 'chip-select--active' : ''}`}
                            onClick={() => toggleObjective(item)}
                          >
                            {active && <Check size={14} />}
                            <span>{item}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Business Stage</label>
                      <div className="chip-select-group">
                        {BUSINESS_STAGES.map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`chip-select ${stage === item ? 'chip-select--active' : ''}`}
                            onClick={() => setStage(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>
                        <Calendar size={13} style={{ marginRight: '0.35rem', verticalAlign: '-2px' }} />
                        Preferred Call Slot
                      </label>
                      <div className="chip-select-group">
                        {CALL_SLOTS.map((s) => (
                          <button
                            key={s.time}
                            type="button"
                            className={`chip-select ${slot === s.time ? 'chip-select--active' : ''}`}
                            onClick={() => setSlot(s.time)}
                          >
                            {s.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="overview">
                      Tell us what&apos;s happening in your business
                    </label>
                    <textarea
                      id="overview"
                      rows={3}
                      required
                      placeholder="Brand positioning, website, CRM/automation, or growth goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span>Send Project Brief</span>
                    <ArrowUpRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <img src="/logo.jpeg" alt="We Promote" className="brand__logo" />
            <div>
              <div className="footer__name">We Promote India</div>
              <div className="footer__tagline">
                We make brands <em>impossible to ignore.</em>
              </div>
            </div>
          </div>

          <div className="footer__links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#process">Process</a>
            <a href="mailto:info@wepromoteindia.com">info@wepromoteindia.com</a>
          </div>

          <div className="footer__copy">
            © {new Date().getFullYear()} We Promote India. Brand Authority House.
          </div>
        </div>
      </footer>
    </>
  )
}
