import { useRef } from 'react'
import { Globe2 } from 'lucide-react'
import { COUNTRIES, PILLARS } from '../data/siteData'
import LazySectionVideo from './LazySectionVideo'

export default function BrandPillarsSection() {
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section section--bordered section--video"
    >
      <LazySectionVideo src="/videos/about.mp4" sectionRef={sectionRef} />

      <div className="container section-video-content">
        <div className="pillars-header">
          <div>
            <span className="eyebrow-mono">Brand Authority House</span>
            <h2 className="editorial-heading">
              We help businesses{' '}
              <span className="editorial-italic">look better and work better.</span>
            </h2>
          </div>
          <p className="pillars-lead">
            We build stronger brands and better ways of running a business —
            uniting external market authority with internal operational clarity.
          </p>
        </div>

        <div className="countries-strip">
          <div className="countries-strip__top">
            <span className="eyebrow-mono">
              <Globe2 size={13} style={{ marginRight: '0.45rem', verticalAlign: '-2px' }} />
              WHERE WE WORK
            </span>
            <span className="muted-mono">5 Countries</span>
          </div>

          <div className="countries-grid">
            {COUNTRIES.map((country) => (
              <div key={country.code} className="country-cell">
                <span className="country-code">{country.code}</span>
                <span className="country-name">{country.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.number} className="pillar-card">
              <div className="pillar-card__top">
                <span className="eyebrow-mono">
                  {pillar.number} — {pillar.label}
                </span>
                <span className="muted-mono">{pillar.subtitle}</span>
              </div>

              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__desc">{pillar.description}</p>

              <div className="pillar-chips">
                {pillar.items.map((item) => (
                  <span key={item} className="pillar-chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
