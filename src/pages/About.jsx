import { ShieldCheck, Monitor, Users, HeartHandshake, Calendar, Users as UsersIcon, ShieldCheck as Shield2, Star } from 'lucide-react'
import { AboutScene } from '../components/SceneIllustration.jsx'
import './About.css'

const aboutFeatures = [
  { icon: ShieldCheck, title: 'Güvenli Tedavi', description: 'Uluslararası hijyen ve sterilizasyon standartları' },
  { icon: Monitor, title: 'Modern Teknoloji', description: 'Dijital görüntüleme ve gelişmiş ekipmanlar' },
  { icon: Users, title: 'Uzman Kadro', description: 'Alanında deneyimli diş hekimleri' },
  { icon: HeartHandshake, title: 'Hasta Odaklı', description: 'Kişiye özel tedavi planı ve yakın takip' },
]

const stats = [
  { icon: Calendar, value: '10+', label: 'Yıllık Deneyim' },
  { icon: UsersIcon, value: '5.000+', label: 'Mutlu Hasta' },
  { icon: Shield2, value: '2.500+', label: 'Başarılı Tedavi' },
  { icon: Star, value: '98%', label: 'Hasta Memnuniyeti' },
]

export default function About() {
  return (
    <div className="page about-page">
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="about-hero-content">
            <span className="eyebrow">Kliniğimiz Hakkında</span>
            <h1>
              Modern Teknoloji,
              <br />
              <span className="text-primary">Uzman Dokunuşu</span>
            </h1>
            <p>
              Dentora Diş Kliniği olarak, hasta memnuniyetini en üst seviyede tutmayı ve
              sağlıklı gülüşler kazandırmayı hedefliyoruz. Deneyimli ekibimiz ve son teknoloji
              ekipmanlarımız ile güvenli, konforlu ve etkili tedaviler sunuyoruz.
            </p>
            <div className="about-features">
              {aboutFeatures.map((f) => (
                <div className="about-feature" key={f.title}>
                  <span className="icon-circle about-feature-icon">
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
          <div className="about-hero-media">
            <AboutScene />
          </div>
        </div>

        <div className="container">
          <div className="stats-strip card">
            {stats.map((s) => (
              <div className="stat-item" key={s.label}>
                <span className="icon-circle filled">
                  <s.icon size={20} />
                </span>
                <div>
                  <strong>{s.value}</strong>
                  <p>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
