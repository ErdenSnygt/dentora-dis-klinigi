import { useState } from 'react'
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  User,
  Phone,
  ArrowRight,
  ShieldCheck,
  Headphones,
  MessageCircle,
  HeartHandshake,
} from 'lucide-react'
import ToothIcon from '../components/ToothIcon.jsx'
import { AppointmentScene } from '../components/SceneIllustration.jsx'
import { testimonials } from '../data/testimonials.js'
import { services } from '../data/services.js'
import './Appointment.css'

const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00']

const helpItems = [
  { icon: Headphones, label: 'Sorularınız mı var?', title: 'Size yardımcı olmaktan mutluluk duyarız.', highlight: true },
  { icon: MessageCircle, title: 'Hızlı Destek', description: 'Uzman ekibimiz size hızlıca dönüş sağlar.' },
  { icon: Phone, title: 'Kolay İletişim', description: 'Telefon, WhatsApp veya e-posta ile ulaşabilirsiniz.' },
  { icon: HeartHandshake, title: 'Hasta Memnuniyeti', description: 'Sizin sağlığınız ve memnuniyetiniz bizim için her şeyden önemli.' },
]

export default function Appointment() {
  const [slide, setSlide] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const rotated = [...testimonials.slice(slide), ...testimonials.slice(0, slide)]

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page appointment-page">
      <section className="section appointment-section">
        <div className="container appointment-grid">
          <div className="appointment-testimonials">
            <span className="eyebrow">Hasta Yorumları</span>
            <h2>
              Mutlu Hastalarımız
              <br />
              <span className="text-primary">En Büyük Referansımız</span>
            </h2>
            <p>
              Hastalarımızın görüşleri bizim için çok değerli. Onların memnuniyeti, her gün
              daha iyiye ulaşmamız için en büyük motivasyonumuz.
            </p>

            <div className="testimonial-cards">
              {rotated.map((t) => (
                <div className="testimonial-card card" key={t.name}>
                  <Quote className="testimonial-quote" size={22} />
                  <div className="testimonial-head">
                    <img src={t.avatar} alt={t.name} />
                    <div>
                      <strong>{t.name}</strong>
                      <div className="stars">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} size={13} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>

            <div className="testimonial-controls">
              <button
                className="slide-arrow"
                aria-label="Önceki"
                onClick={() => setSlide((s) => (s - 1 + testimonials.length) % testimonials.length)}
              >
                <ChevronLeft size={18} />
              </button>
              <div className="testimonial-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === slide ? 'is-active' : ''}`}
                    aria-label={`${i + 1}. yorum grubu`}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
              <button
                className="slide-arrow"
                aria-label="Sonraki"
                onClick={() => setSlide((s) => (s + 1) % testimonials.length)}
              >
                <ChevronRight size={18} />
              </button>
              <button type="button" className="btn btn-outline testimonial-cta">
                Tüm Yorumları Gör <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="appointment-visual">
            <AppointmentScene />

            <div className="appointment-form-card card">
              <div className="appointment-form-head">
                <span className="icon-circle filled">
                  <Calendar size={22} />
                </span>
                <div>
                  <h3>Online Randevunuzu Hemen Alın</h3>
                  <p>Size en uygun tarih ve saati seçin, sağlıklı gülüşünüze bir adım daha yaklaşın.</p>
                </div>
              </div>

              {submitted ? (
                <div className="form-success">
                  <ShieldCheck size={22} />
                  <p>Randevu talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecek.</p>
                </div>
              ) : (
                <form className="appointment-form" onSubmit={handleSubmit}>
                  <label className="form-field">
                    <ToothIcon size={18} />
                    <select required defaultValue="">
                      <option value="" disabled>Hizmet Seçiniz</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>{s.title}</option>
                      ))}
                    </select>
                  </label>

                  <div className="form-row">
                    <label className="form-field">
                      <Calendar size={18} />
                      <input type="date" required />
                    </label>
                    <label className="form-field">
                      <Clock size={18} />
                      <select required defaultValue="">
                        <option value="" disabled>Saat Seçiniz</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="form-field">
                    <User size={18} />
                    <input type="text" placeholder="Ad Soyad" required />
                  </label>

                  <label className="form-field">
                    <Phone size={18} />
                    <input type="tel" placeholder="Telefon Numaranız" required />
                  </label>

                  <button type="submit" className="btn btn-primary appointment-submit">
                    Randevu Oluştur
                    <ArrowRight size={18} />
                  </button>

                  <p className="form-note">
                    <ShieldCheck size={14} />
                    Kişisel bilgileriniz 256 bit SSL sertifikası ile korunmaktadır.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="help-band">
        <div className="container help-band-grid">
          {helpItems.map((item) => (
            <div className={`help-item ${item.highlight ? 'help-item-highlight' : ''}`} key={item.title}>
              <span className="help-icon">
                <item.icon size={item.highlight ? 26 : 22} />
              </span>
              <div>
                {item.highlight ? (
                  <>
                    <small>{item.label}</small>
                    <strong className="help-title-lg">{item.title}</strong>
                  </>
                ) : (
                  <>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
