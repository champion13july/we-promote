import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PROCESS_STEPS } from '../data/siteData'
import LazySectionVideo from './LazySectionVideo'

export default function ProcessSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section section--bordered section--video"
    >
      <LazySectionVideo src="/videos/process.mp4" sectionRef={sectionRef} />

      <div className="container section-video-content">
        <div className="section-header">
          <span className="eyebrow-mono">Methodology &amp; Workflow</span>
          <h2 className="editorial-heading">
            Our strategic process{' '}
            <span className="editorial-italic">from discovery to scale.</span>
          </h2>
          <p className="pillars-lead" style={{ marginTop: '0.85rem' }}>
            A structured yet fluid methodology engineered to minimize friction,
            maintain creative excellence, and deliver measurable brand growth at
            every phase.
          </p>
        </div>

        <div className="process-list">
          {PROCESS_STEPS.map((step, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={step.number}
                className={`process-item ${isOpen ? 'process-item--open' : ''}`}
              >
                <button
                  type="button"
                  className="process-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <div className="process-trigger__left">
                    <span className="process-num">{step.number}</span>
                    <div>
                      <div className="process-timeline">{step.timeline}</div>
                      <h3 className="process-title">{step.title}</h3>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`process-chevron ${isOpen ? 'process-chevron--open' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="process-body">
                    <p className="process-subtitle">{step.subtitle}</p>
                    <p className="process-desc">{step.description}</p>
                    <div className="pillar-chips">
                      {step.deliverables.map((item) => (
                        <span key={item} className="pillar-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
