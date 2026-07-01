import { BriefcaseBusiness, Home, Lightbulb, Menu, MessageCircle, Phone, Rocket, ShieldCheck, UsersRound, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import logoPrimary from '../assets/branding/01-logo-primary.png'
import { siteContent } from '../content/siteContent'

type MobileNavigationProps = {
  buttonClassName: string
}

type MobileMenuItem = {
  label: string
  href: string
  Icon: typeof Home
  highlight?: string
}

const menuItems: readonly MobileMenuItem[] = [
  { label: 'Home', href: '#home', Icon: Home },
  { label: 'FREE Ideas', href: '#free-ideas', Icon: Lightbulb, highlight: 'FREE' },
  { label: 'Why Us', href: '#services', Icon: UsersRound },
  { label: 'Our Work', href: '#our-work', Icon: BriefcaseBusiness },
  { label: 'Reviews', href: '#reviews', Icon: MessageCircle },
  { label: 'Get Started', href: '#get-started', Icon: Rocket },
  { label: 'Contact', href: '#contact', Icon: Phone },
] as const

export function MobileNavigation({ buttonClassName }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isRendered, setIsRendered] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen || !isRendered) return

    const timer = window.setTimeout(() => setIsRendered(false), 280)
    return () => window.clearTimeout(timer)
  }, [isOpen, isRendered])

  const openMenu = () => {
    setIsRendered(true)
    window.requestAnimationFrame(() => setIsOpen(true))
  }
  const closeMenu = () => setIsOpen(false)

  const handleMenuClick = (href: string) => {
    closeMenu()

    window.setTimeout(() => {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 280)
  }

  return (
    <>
      <button
        type="button"
        className={`inline-flex ${buttonClassName} lg:hidden`}
        aria-label={siteContent.header.actions.menu}
        aria-expanded={isOpen}
        aria-controls="mobile-floating-menu"
        onClick={openMenu}
      >
        <Menu size={20} strokeWidth={2} aria-hidden="true" />
      </button>

      {isRendered ? (
        <div className={`mobile-menu-layer ${isOpen ? 'mobile-menu-layer--open' : ''}`} aria-hidden={!isOpen}>
          <button type="button" className="mobile-menu-overlay" aria-label="Close menu" onClick={closeMenu} />

          <nav id="mobile-floating-menu" className="mobile-menu-panel" aria-label="Mobile menu">
            <div className="mobile-menu-panel__header">
              <img src={logoPrimary} alt={siteContent.companyName} className="mobile-menu-panel__logo" />
              <button type="button" className="mobile-menu-panel__close" aria-label="Close menu" onClick={closeMenu}>
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <ul className="mobile-menu-panel__list">
              {menuItems.map(({ label, href, Icon, highlight }) => (
                <li key={label}>
                  <button type="button" className="mobile-menu-panel__item" onClick={() => handleMenuClick(href)}>
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      {highlight && label.startsWith(highlight) ? (
                        <>
                          <span className="mobile-menu-panel__gold">{highlight}</span>
                          {label.slice(highlight.length)}
                        </>
                      ) : (
                        label
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mobile-menu-panel__trust">
              <ShieldCheck size={34} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h2>Your information is safe</h2>
                <p>
                  We respect your privacy.
                  <br />
                  We never share your data.
                </p>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  )
}
