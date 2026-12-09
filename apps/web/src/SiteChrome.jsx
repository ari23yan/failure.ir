import { useState } from 'react'
import Brand from './Brand.jsx'
import './SiteChrome.css'

const NAV_ITEMS = [
  { id: 'wall', label: 'دیوار', href: '/' },
  { id: 'submit', label: 'ثبت شکست', href: '/submit' },
  { id: 'search', label: 'جست‌وجو', href: '/#wall' },
  { id: 'about', label: 'درباره', href: '/about' },
]

function SiteHeader({ activePage, onSearch, children, brandLabel = 'بازگشت به دیوار شکست' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const handleSearch = (event) => {
    if (!onSearch) return
    event.preventDefault()
    closeMenu()
    onSearch()
  }

  return (
    <header className="site-header" dir="rtl">
      <Brand href="/" label={brandLabel} />
      <nav id="site-navigation" className={`site-header-nav${menuOpen ? ' is-open' : ''}`} aria-label="منوی اصلی">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            aria-current={activePage === item.id ? 'page' : undefined}
            onClick={item.id === 'search' ? handleSearch : closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        className="site-menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? 'بستن منو' : 'بازکردن منو'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true"><i /><i /><i /></span>
      </button>
      <div className="site-header-tools">{children}</div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer" dir="rtl">
      <a className="site-footer-domain" href="/" dir="ltr">failure.ir</a>
    </footer>
  )
}

export { SiteHeader, SiteFooter }
