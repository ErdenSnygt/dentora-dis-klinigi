import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, User, AtSign, MessageSquare, Send, ShieldCheck, Navigation } from 'lucide-react'
import { ContactScene } from '../components/SceneIllustration.jsx'
import ServiceIllustration from '../components/ServiceIllustration.jsx'
import './Contact.css'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adres',
    lines: ['Levent Mah. Büyükdere Cad. No:120', 'Kat: 3, Beşiktaş / İstanbul'],
  },
  {
    icon: Phone,
    title: 'Telefon',
    lines: ['+90 212 123 45 67'],
  },
  {
    icon: Mail,
    title: 'E-posta',
    lines: ['info@dentora.com.tr'],
  },
  {
    icon: Clock,
    title: 'Çalışma Saatleri',
    lines: ['Pazartesi - Cumartesi  09:00 - 19:00', 'Pazar  10:00 - 16:00'],
  },
]

const subjects = [
  'Randevu Talebi',
  'Tedavi Hakkında Bilgi',
  'Fiyat Bilgisi',
  'Şikayet / Öneri',
  'Diğer',
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="page contact-page">
      <section className="section contact-section">
        <div className="container contact-top-grid">
          <div className="contact-info-col">
            <span className="eyebrow">İletişim</span>
            <h1>
              Bizimle İletişime Geçin,
              <br />
              <span className="text-primary">Gülüşünüz Güvende Olsun!</span>
            </h1>
            <p>
              Sorularınız, randevu talepleriniz veya detaylı bilgi almak için bizimle iletişime
              geçebilirsiniz. Ekibimiz size yardımcı olmaktan memnuniyet duyar.
            </p>

            <ul className="contact-info-list">
              {contactInfo.map((item) => (
                <li key={item.title}>
                  <span className="icon-circle">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    {item.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact-image">
              <ContactScene />
            </div>
          </div>

          <div className="contact-form-col card">
            <h3>Bize Mesaj Gönderin</h3>

            {sent ? (
              <div className="form-success">
                <ShieldCheck size={22} />
                <p>Mesajınız alındı. Ekibimiz en kısa sürede size dönüş yapacaktır.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label className="form-field">
                    <User size={18} />
                    <input type="text" placeholder="Adınız Soyadınız" required />
                  </label>
                  <label className="form-field">
                    <AtSign size={18} />
                    <input type="email" placeholder="E-posta Adresiniz" required />
                  </label>
                </div>

                <label className="form-field">
                  <Phone size={18} />
                  <input type="tel" placeholder="Telefon Numaranız" required />
                </label>

                <label className="form-field">
                  <MessageSquare size={18} />
                  <select required defaultValue="">
                    <option value="" disabled>Konu Seçiniz</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>

                <label className="form-field form-field-textarea">
                  <textarea placeholder="Mesajınız" rows={5} required />
                </label>

                <button type="submit" className="btn btn-primary contact-submit">
                  Mesaj Gönder
                  <Send size={17} />
                </button>

                <p className="form-note">
                  <ShieldCheck size={14} />
                  Kişisel bilgileriniz 256 bit SSL sertifikası ile korunmaktadır.
                </p>
              </form>
            )}
          </div>

          <div className="contact-map-col">
            <div className="contact-map">
              <iframe
                title="Dentora Diş Kliniği Konumu"
                src="https://www.openstreetmap.org/export/embed.html?bbox=28.995%2C41.070%2C29.035%2C41.100&layer=mapnik&marker=41.085%2C29.015"
                loading="lazy"
              />
            </div>
            <div className="contact-map-card card">
              <div className="contact-map-thumb">
                <ServiceIllustration icon="whitening" title="Dentora Diş Kliniği" />
              </div>
              <div>
                <strong>Dentora Diş Kliniği</strong>
                <p>Modern ekipmanlarımız ve uzman kadromuzla sağlıklı gülüşler kazandırıyoruz.</p>
                <a
                  className="btn btn-outline map-directions-btn"
                  href="https://www.openstreetmap.org/directions?to=41.085%2C29.015"
                  target="_blank"
                  rel="noreferrer"
                >
                  Yol Tarifi Al <Navigation size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
