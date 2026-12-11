import { useState } from 'react'

const NAV_ITEMS = [
  { label: 'Home', hasDropdown: false },
  { label: 'About', hasDropdown: false },
  { label: 'Services', hasDropdown: true },
  { label: 'Pricing', hasDropdown: false },
  { label: 'Solution', hasDropdown: false },
]

function UpFoundLogo() {
  return (
    <svg className="brand-logo" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ufTopOuter" x1="8" y1="3" x2="27" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9cffd4" />
          <stop offset="100%" stopColor="#26df93" />
        </linearGradient>
        <linearGradient id="ufWallOuter" x1="23" y1="11" x2="23" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d68a" />
          <stop offset="100%" stopColor="#097d4f" />
        </linearGradient>
        <linearGradient id="ufTopInner" x1="4" y1="8" x2="19" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b2ffe0" />
          <stop offset="100%" stopColor="#2ee59a" />
        </linearGradient>
        <linearGradient id="ufWallInner" x1="15" y1="13" x2="15" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1ed085" />
          <stop offset="100%" stopColor="#0a6d45" />
        </linearGradient>
        <linearGradient id="ufAccent" x1="4" y1="17" x2="11" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5ff7b8" />
          <stop offset="100%" stopColor="#119761" />
        </linearGradient>
      </defs>
      <path d="M9.5 6.8L15.4 3.4L27.2 10.2L22.2 13.1L15.4 9.1L13.1 10.4L9.5 6.8Z" fill="url(#ufTopOuter)" />
      <path d="M27.2 10.2V23.4L22.2 26.3V13.1L27.2 10.2Z" fill="url(#ufWallOuter)" />
      <path d="M4.2 11.4L9.8 8.2L19.4 13.7L14.5 16.5L9.8 13.8L7.6 15.1L4.2 11.4Z" fill="url(#ufTopInner)" />
      <path d="M19.4 13.7V25.4L14.5 28.2V16.5L19.4 13.7Z" fill="url(#ufWallInner)" />
      <path d="M4.2 17.5L10.4 21.1L7.2 25.4L4.2 22.8V17.5Z" fill="url(#ufAccent)" />
    </svg>
  )
}

function ChevronDownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg className="lang-globe" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.15" />
      <ellipse cx="8" cy="8" rx="2.6" ry="6" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2.3 8H13.7" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg className="stat-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TrendUpIcon() {
  return (
    <svg className="trend-icon" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 9.5V2.5M6 2.5L3 5.5M6 2.5L9 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2.25" y="2.25" width="13.5" height="13.5" rx="3.75" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="9" cy="9" r="3.1" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="12.75" cy="5.25" r="0.85" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M10.4 15.5V9.6H12.35L12.65 7.3H10.4V5.85C10.4 5.18 10.6 4.72 11.55 4.72H12.75V2.68C12.54 2.65 11.82 2.58 10.98 2.58C9.24 2.58 8.05 3.65 8.05 5.6V7.3H6.05V9.6H8.05V15.5H10.4Z" fill="currentColor" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3.2 3L7.85 9.2L3.15 14.25H4.8L8.58 10.18L11.65 14.25H14.85L9.92 7.68L14.32 3H12.68L9.18 6.75L6.38 3H3.2ZM5.4 4.15H5.9L12.65 13.1H12.15L5.4 4.15Z" fill="currentColor" />
    </svg>
  )
}

function MouseScrollIcon() {
  return (
    <svg className="scroll-mouse" viewBox="0 0 16 22" fill="none" aria-hidden="true">
      <rect x="2" y="1.5" width="12" height="19" rx="6" stroke="currentColor" strokeWidth="1.25" />
      <line className="scroll-wheel" x1="8" y1="5.5" x2="8" y2="8.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Home')
  const radius = 31
  const circumference = 2 * Math.PI * radius
  const trackLength = circumference * (250 / 360)
  const progressLength = trackLength * 0.86

  return (
    <main className="page-shell">
      <section className="hero-frame" aria-label="UpFound Legacy Bank Landing Page">
        <div className="hero-bg" aria-hidden="true" />

        <header className="navbar">
          <a href="#top" className="brand">
            <UpFoundLogo />
            <span className="brand-name">UpFound</span>
          </a>

          <nav className="nav-pill" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`nav-link${activeNav === item.label ? ' is-active' : ''}`}
                onClick={() => setActiveNav(item.label)}
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDownIcon className="nav-chevron" />}
              </button>
            ))}

            <button type="button" className="lang-pill" aria-label="Select Language">
              <GlobeIcon />
              <span>English</span>
              <ChevronDownIcon className="nav-chevron" />
            </button>
          </nav>

          <button type="button" className="login-btn">
            Login / Register
          </button>
        </header>

        <h1 className="legacy-heading">Legacy Bank</h1>

        <div className="hero-visual">
          <img
            src="/hero-card.png"
            alt="Transparent emerald glass bank card floating with gemstones above a geometric glass podium"
            className="hero-card-img"
          />
        </div>

        <div className="left-content">
          <h2 className="hero-title">
            FUEL FOR
            <br />
            STARTUPS
          </h2>
          <p className="hero-description">
            Strategic guidance, funding support,
            <br />
            and growth acceleration for early-
            <br />
            stage ventures.
          </p>
          <div className="cta-group">
            <button type="button" className="btn-primary">
              Get Started
            </button>
            <button type="button" className="btn-secondary">
              Contact Us
            </button>
          </div>
        </div>

        <aside className="social-rail" aria-label="Social Media">
          <a href="#instagram" className="social-btn" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href="#facebook" className="social-btn" aria-label="Facebook">
            <FacebookIcon />
          </a>
          <a href="#x" className="social-btn" aria-label="X">
            <XIcon />
          </a>
        </aside>

        <aside className="stats-card" aria-label="Launching Startups Statistics">
          <div className="stats-header">
            <span className="stats-title">Launching Startups</span>
            <ArrowUpRightIcon />
          </div>

          <div className="stats-body">
            <div className="stats-metrics">
              <div className="metric-row">
                <strong className="metric-val">83%</strong>
                <span className="metric-label">Success Rate</span>
              </div>
              <div className="metrics-divider" aria-hidden="true" />
              <div className="metric-row is-muted">
                <strong className="metric-val">17%</strong>
                <span className="metric-label">Failure Rate</span>
              </div>
            </div>

            <div className="stats-gauge-col">
              <div className="gauge-wrap">
                <svg className="gauge-svg" viewBox="0 0 80 64" aria-hidden="true">
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d37b" />
                      <stop offset="55%" stopColor="#72e862" />
                      <stop offset="100%" stopColor="#b5f54a" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="40"
                    cy="38"
                    r={radius}
                    fill="none"
                    stroke="rgba(164, 198, 186, 0.16)"
                    strokeWidth="5.8"
                    strokeLinecap="round"
                    strokeDasharray={`${trackLength} ${circumference}`}
                    transform="rotate(145 40 38)"
                  />
                  <circle
                    cx="40"
                    cy="38"
                    r={radius}
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="5.8"
                    strokeLinecap="round"
                    strokeDasharray={`${progressLength} ${circumference}`}
                    transform="rotate(145 40 38)"
                  />
                </svg>
                <div className="gauge-center">
                  <span className="gauge-percent">86%</span>
                </div>
              </div>
              <div className="gauge-trend">
                <TrendUpIcon />
                <span>+4.52%</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="scroll-indicator">
          <MouseScrollIcon />
          <span className="scroll-text">
            Scroll to
            <br />
            explore more
          </span>
        </div>
      </section>
    </main>
  )
}
