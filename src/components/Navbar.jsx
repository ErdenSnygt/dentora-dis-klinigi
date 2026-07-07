import { NavLink } from 'react-router-dom'
import { Phone, Calendar, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Logo from './Logo.jsx'
import './Navbar.css'

const navLinks = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/hizmetlerimiz', label: 'Hizmetlerimiz' },
  { to: '/doktorlarimiz', label: 'Doktorlarımız' },
  { to: '/blog', label: 'Blog' },
  { to: '/iletisim', label: 'İletişim' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />

        <nav className={`navbar-nav ${open ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href="tel:+902121234567" className="navbar-phone">
            <span className="icon-circle navbar-phone-icon">
              <Phone size={16} />
            </span>
            <span>
              <small>Bizi Arayın</small>
              <strong>+90 212 123 45 67</strong>
            </span>
          </a>
          <NavLink to="/randevu" className="btn btn-primary navbar-cta">
            <Calendar size={17} />
            <span>Online Randevu</span>
          </NavLink>
          <button
            className="navbar-toggle"
            aria-label="Menüyü aç/kapat"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}
