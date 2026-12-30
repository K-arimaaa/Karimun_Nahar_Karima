import { useState, useEffect } from 'react'

interface NavProps {
  dark: boolean
  toggleDark: () => void
}

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

const MenuIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="8" x2="20" y2="8" />
    <line x1="4" y1="16" x2="20" y2="16" />
  </svg>
)

const CloseIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav({ dark, toggleDark }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      let current = ''
      for (const { href } of navLinks) {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top <= 100) {
          current = href.slice(1)
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-2xl border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[68px]">
        <a href="#" className="font-display font-black text-xl tracking-tighter select-none">
          <span className="text-primary">K</span>NK
          <span className="text-accent-ink">.</span>
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-11 items-center font-mono text-sm tracking-wide transition-all duration-200 hover:text-primary ${
                active === link.href.slice(1)
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Dark mode"
            aria-pressed={dark}
            className="size-11 rounded-lg flex items-center justify-center bg-muted hover:bg-secondary text-muted-foreground hover:text-primary transition-all duration-300"
            style={{ transition: 'background 0.3s, color 0.3s, transform 0.3s' }}
          >
            <span
              style={{
                display: 'inline-flex',
                transform: dark ? 'rotate(0deg)' : 'rotate(180deg)',
                transition: 'transform 0.4s ease',
              }}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Navigation menu"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
            className="md:hidden size-11 rounded-lg flex items-center justify-center bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="md:hidden bg-background/95 backdrop-blur-2xl border-b border-border py-5 px-6">
          <div className="flex flex-col gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-11 items-center font-mono text-sm transition-colors ${
                  active === link.href.slice(1)
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
