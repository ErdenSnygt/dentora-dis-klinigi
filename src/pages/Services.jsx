import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Users,
  Calendar,
  Armchair,
  Monitor,
  Anchor,
  Sparkles,
  Gem,
  Smile,
  Activity,
  Search,
  Baby,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react'
import ServiceIllustration from '../components/ServiceIllustration.jsx'
import { ServicesScene } from '../components/SceneIllustration.jsx'
import { services } from '../data/services.js'
import './Services.css'

const iconMap = {
  implant: Anchor,
  whitening: Sparkles,
  veneer: Gem,
  ortho: Smile,
  canal: Activity,
  gum: Search,
  kids: Baby,
  denture: LayoutGrid,
}

const topFeatures = [
  { icon: ShieldCheck, title: 'Güvenli & Hijyenik', description: 'Uluslararası hijyen standartları' },
  { icon: Users, title: 'Uzman Kadro', description: 'Deneyimli ve güler yüzlü ekibimizle yanınızdayız' },
  { icon: Calendar, title: 'Kolay Randevu', description: 'Online randevu sistemi ile hızlı ve kolay işlem' },
]

const bottomFeatures = [
  { icon: ShieldCheck, title: 'Hijyenik Ortam', description: 'Kliniğimiz, uluslararası sterilizasyon ve hijyen standartlarında hizmet verir.' },
  { icon: Users, title: 'Uzman Kadro', description: 'Alanında uzman diş hekimlerimiz ile güvenli tedavi sunuyoruz.' },
  { icon: Monitor, title: 'Modern Teknoloji', description: 'En yeni teknoloji ve ekipmanlarla konforlu tedavi imkanı sağlıyoruz.' },
  { icon: Calendar, title: 'Hızlı & Kolay Randevu', description: 'Online randevu sistemimiz ile zamanınızı size göre planlayın.' },
]

export default function Services() {
  return (
    <div className="page services-page">
      <section className="services-hero">
        <div className="container services-hero-inner">
          <div className="services-hero-content">
            <span className="eyebrow">Hizmetlerimiz</span>
            <h1>
              Sağlıklı Gülüşler İçin
              <br />
              <span className="text-primary">Kapsamlı Çözümler</span>
            </h1>
            <p>
              Modern teknoloji ve uzman kadromuzla, ağız ve diş sağlığınız için en kaliteli
              hizmetleri sunuyoruz.
            </p>
            <div className="services-hero-features">
              {topFeatures.map((f) => (
                <div className="mini-feature" key={f.title}>
                  <span className="icon-circle mini-feature-icon">
                    <f.icon size={20} />
                  </span>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="services-hero-media">
            <ServicesScene />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => {
              const Icon = iconMap[service.icon]
              return (
                <div className="service-card card" key={service.slug}>
                  <div className="service-card-media">
                    <span className="icon-circle service-card-icon">
                      <Icon size={20} />
                    </span>
                    <ServiceIllustration icon={service.icon} title={service.title} />
                  </div>
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link to="/randevu" className="link-arrow">
                      Detaylı Bilgi <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-bottom-strip">
        <div className="container services-bottom-grid">
          {bottomFeatures.map((f) => (
            <div className="bottom-feature" key={f.title}>
              <span className="icon-circle filled">
                <f.icon size={22} />
              </span>
              <div>
                <strong>{f.title}</strong>
                <p>{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
