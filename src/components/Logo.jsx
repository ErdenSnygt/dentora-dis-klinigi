import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ variant = 'dark' }) {
  return (
    <Link to="/" className={`logo logo-${variant}`} aria-label="Dentora Diş Kliniği - Ana Sayfa">
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-icon">
        <path
          d="M19 5c-5.2 0-9 3.3-9 8 0 3.1.9 4.9 1.6 7.7.7 2.7 1.3 6.1 2 9.5.3 1.5 1.2 2.3 2.2 2.3 1.1 0 1.7-.8 2-2 .5-2 .8-4.5 1.2-4.5s.7 2.5 1.2 4.5c.3 1.2.9 2 2 2 1 0 1.9-.8 2.2-2.3.7-3.4 1.3-6.8 2-9.5.7-2.8 1.6-4.6 1.6-7.7 0-4.7-3.8-8-9-8Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M30.5 4.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"
          fill="currentColor"
        />
      </svg>
      <span className="logo-text">
        <strong>DENTORA</strong>
        <small>DİŞ KLİNİĞİ</small>
      </span>
    </Link>
  )
}
