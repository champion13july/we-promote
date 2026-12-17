import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { INDUSTRIES, SERVICES_LIST } from '../data/siteData'

export default function ServicesAndIndustriesSection() {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_LIST[0].id)
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id)
  const servicesSectionRef = useRef(null)
  const servicesVideoRef = useRef(null)
  const industriesSectionRef = useRef(null)
  const industriesVideoRef = useRef(null)

  useEffect(() => {
    const pairs = [
      [servicesSectionRef.current, servicesVideoRef.current],
      [industriesSectionRef.current, industriesVideoRef.current],
    ]
    const observers = pairs
      .filter(([sec, vid]) => sec && vid)
      .map(([sec, vid]) => {
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              vid.play().catch(() => {})
            } else {
              vid.pause()
            }
          },
          { threshold: 0.2 }
        )
        obs.observe(sec)
        return obs
      })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  const activeService =
    SERVICES_LIST.find((s) => s.id === activeServiceId) ?? SERVICES_LIST[0]
  const activeIndustry =
    INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0]

  return (
    <>
      {/* Services */}
      <section
        ref={servicesSectionRef}
        id="services"
        className="section section--bordered section--video"
      >
        <div className="section-video-bg" aria-hidden="true">
          <video
            ref={servicesVideoRef}
            className="section-video-bg__media"
            src="/videos/services.mp4"
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="section-video-bg__scrim" />
        </div>
        <div className="container section-video-content">
          <div className="section-header">
            <span className="eyebrow-mono">Capabilities</span>
            <h2 className="editorial-heading">
              The complete spectrum of{' '}
              <span className="editorial-italic">brand &amp; business systems.</span>
            </h2>
          </div>

          <div className="split-tabs">
            <div className="tab-list" role="tablist" aria-label="Services">
              {SERVICES_LIST.map((service) => {
                const isActive = service.id === activeService.id
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tab-item ${isActive ? 'tab-item--active' : ''}`}
                    onClick={() => setActiveServiceId(service.id)}
                  >
                    <span className="tab-item__num">{service.number}</span>
                    <span className="tab-item__title">{service.title}</span>
                    <ArrowRight size={16} className="tab-item__arrow" />
                  </button>
                )
              })}
            </div>

            <div className="tab-panel" role="tabpanel">
              <div className="tab-panel__top">
                <span className="eyebrow-mono">{activeService.number} // CAPABILITY</span>
                <span className="muted-mono">{activeService.selectedWork}</span>
              </div>

              <h3 className="tab-panel__title">{activeService.title}</h3>
              <p className="tab-panel__subtitle">{activeService.subtitle}</p>
              <p className="tab-panel__desc">{activeService.description}</p>

              <div className="capabilities-grid">
                {activeService.capabilities.map((cap) => (
                  <div key={cap} className="capability-item">
                    <CheckCircle2 size={16} className="capability-item__icon" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section
        ref={industriesSectionRef}
        id="industries"
        className="section section--bordered section--video"
      >
        <div className="section-video-bg" aria-hidden="true">
          <video
            ref={industriesVideoRef}
            className="section-video-bg__media"
            src="/videos/industries.mp4"
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="section-video-bg__scrim" />
        </div>
        <div className="container section-video-content">
          <div className="section-header">
            <span className="eyebrow-mono">Sectors &amp; Expertise</span>
            <h2 className="editorial-heading">
              Industries where we{' '}
              <span className="editorial-italic">command category leadership.</span>
            </h2>
          </div>

          <div className="split-tabs">
            <div className="tab-list" role="tablist" aria-label="Industries">
              {INDUSTRIES.map((industry) => {
                const isActive = industry.id === activeIndustry.id
                return (
                  <button
                    key={industry.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tab-item ${isActive ? 'tab-item--active' : ''}`}
                    onClick={() => setActiveIndustryId(industry.id)}
                  >
                    <span className="tab-item__num">{industry.number}</span>
                    <span className="tab-item__title">{industry.title}</span>
                    <ArrowRight size={16} className="tab-item__arrow" />
                  </button>
                )
              })}
            </div>

            <div className="tab-panel" role="tabpanel">
              <div className="tab-panel__top">
                <span className="eyebrow-mono">{activeIndustry.number} // SECTOR</span>
                <span className="muted-mono">Execution in Practice</span>
              </div>

              <h3 className="tab-panel__title">{activeIndustry.title}</h3>
              <p className="tab-panel__subtitle">{activeIndustry.tagline}</p>
              <p className="tab-panel__desc">{activeIndustry.description}</p>

              <div className="industry-meta">
                <div>
                  <span className="eyebrow-mono" style={{ display: 'block', marginBottom: '0.6rem' }}>
                    Partner Brands
                  </span>
                  <div className="pillar-chips">
                    {activeIndustry.brands.map((brand) => (
                      <span key={brand} className="pillar-chip">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="eyebrow-mono" style={{ display: 'block', marginBottom: '0.6rem' }}>
                    Core Focus
                  </span>
                  <div className="pillar-chips">
                    {activeIndustry.capabilities.map((cap) => (
                      <span key={cap} className="metric-pill">
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
