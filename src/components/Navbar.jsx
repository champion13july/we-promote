import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
]

export default function Navbar({ scrolled, onStartProject }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#top" className="brand" aria-label="We Promote — Brand Authority House">
          <img src="/logo.jpeg" alt="We Promote" className="brand__logo" />
          <span className="brand__text">
            We <span className="brand__accent">Promote</span>
          </span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="#contact" className="nav-cta" onClick={onStartProject}>
            Start a Project
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={handleLinkClick}>
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary"
            style={{ justifyContent: 'center', marginTop: '0.5rem' }}
            onClick={() => {
              handleLinkClick()
              onStartProject?.()
            }}
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}
