import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { CASE_STUDIES, FEATURED_BRANDS, MARQUEE_TAGS } from '../data/siteData'

export default function WorkAndBrandsSection() {
  const [activeCase, setActiveCase] = useState(null)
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
      { threshold: 0.15 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="section section--video">
      <div className="section-video-bg" aria-hidden="true">
        <video
          ref={videoRef}
          className="section-video-bg__media"
          src="/videos/work.mp4"
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="section-video-bg__scrim" />
      </div>
      {/* Infinite capability marquee */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
            <span key={`${tag}-${idx}`} className="marquee-item">
              {tag}
              <span className="marquee-sep">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container section-video-content">
        {/* Brands Trust Grid */}
        <div className="section-center-header">
          <span className="eyebrow-mono">Trusted Footprint</span>
          <h2 className="editorial-heading editorial-heading--center">
            Brands we&apos;ve helped shape, position and promote
          </h2>
          <p className="editorial-sub-italic">
            We don’t imitate competitors. We position brands above them.
          </p>
        </div>

        <div className="brands-grid">
          {FEATURED_BRANDS.map((brand) => (
            <div key={brand.name} className="brand-tile">
              <span className="brand-tile__name">{brand.name}</span>
              <span className="brand-tile__sector">{brand.sector}</span>
            </div>
          ))}
        </div>

        <div className="brands-footer-pill">
          <span>...and 150+ more brands worldwide</span>
        </div>

        {/* Selected Case Studies */}
        <div className="cases-block">
          <div className="cases-header">
            <div>
              <span className="eyebrow-mono">Selected Work &amp; Capability</span>
              <h3 className="section-title">Execution in practice</h3>
            </div>
            <p className="cases-note">
              Click any mandate to inspect the regional scope, execution, and impact.
            </p>
          </div>

          <div className="cases-grid">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                type="button"
                className="case-card"
                onClick={() => setActiveCase(study)}
              >
                <div className="case-card__meta">
                  <span className="case-card__timeline">{study.timeline}</span>
                  <span className="case-card__region">{study.region}</span>
                </div>

                <div className="case-card__title-row">
                  <h4 className="case-card__name">{study.name}</h4>
                  <ArrowUpRight size={18} className="case-card__arrow" />
                </div>

                <p className="case-card__headline">{study.headline}</p>

                <div className="case-card__metrics">
                  {study.metrics.map((metric) => (
                    <span key={metric} className="metric-pill">
                      {metric}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeCase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow-mono">
                  {activeCase.timeline} · {activeCase.region}
                </span>
                <h3 id="case-modal-title" className="modal-title" style={{ marginTop: '0.35rem' }}>
                  {activeCase.name}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close case study"
                onClick={() => setActiveCase(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="case-modal__headline">{activeCase.headline}</p>
            <p className="case-modal__desc">{activeCase.description}</p>

            <div className="case-modal__footer">
              <div className="case-card__metrics">
                {activeCase.metrics.map((m) => (
                  <span key={m} className="metric-pill">
                    {m}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="btn-primary"
                onClick={() => setActiveCase(null)}
              >
                <span>Discuss Similar Mandate</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
