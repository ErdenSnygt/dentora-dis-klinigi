import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react'
import Logo from './Logo.jsx'
import './Footer.css'

const quickLinks = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/hizmetlerimiz', label: 'Hizmetlerimiz' },
  { to: '/doktorlarimiz', label: 'Doktorlarımız' },
  { to: '/iletisim', label: 'İletişim' },
  { to: '/blog', label: 'Blog' },
]

const serviceLinks = [
  'İmplant Tedavisi',
  'Diş Beyazlatma',
  'Porselen Lamina',
  'Ortodonti',
  'Kanal Tedavisi',
]

const treatmentLinks = [
  'Diş Eti Tedavisi',
  'Çocuk Diş Hekimliği',
  'Protez Tedavisi',
  'Dijital Röntgen',
  'Diş Taşı Temizliği',
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Logo variant="light" />
          <p>
            Modern teknoloji ve uzman kadromuzla ağız ve diş sağlığınız için en kaliteli
            hizmetleri sunuyoruz.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="Youtube"><Youtube size={18} /></a>
            <a href="#" aria-label="Linkedin"><Linkedin size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Hızlı Linkler</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Hizmetlerimiz</h4>
          <ul>
            {serviceLinks.map((label) => (
              <li key={label}>
                <Link to="/hizmetlerimiz">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Tedaviler</h4>
          <ul>
            {treatmentLinks.map((label) => (
              <li key={label}>
                <Link to="/hizmetlerimiz">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Bize Ulaşın</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} />
              <span>Levent Mah. Büyükdere Cad. No:120 Kat: 3, Beşiktaş / İstanbul</span>
            </li>
            <li>
              <Phone size={18} />
              <span>+90 212 123 45 67</span>
            </li>
            <li>
              <Mail size={18} />
              <span>info@dentora.com.tr</span>
            </li>
            <li>
              <Clock size={18} />
              <span>Pzt - Cmt: 09:00 - 19:00 / Pazar: 10:00 - 16:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Dentora Diş Kliniği. Tüm hakları saklıdır.</p>
          <div className="footer-legal">
            <a href="#">KVKK</a>
            <a href="#">Gizlilik Politikası</a>
            <a href="#">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
