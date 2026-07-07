import { Link } from 'react-router-dom'
import { Calendar, ShieldCheck, Armchair, Star } from 'lucide-react'
import ToothIcon from '../components/ToothIcon.jsx'
import { HeroScene } from '../components/SceneIllustration.jsx'
import { avatarStack } from '../data/testimonials.js'
import './Home.css'

const features = [
  {
    icon: <ToothIcon size={24} />,
    title: 'Uzman Kadro',
    description: 'Alanında uzman diş hekimleri ve deneyimli sağlık ekibi',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Hijyenik Ortam',
    description: 'Uluslararası sterilizasyon standartlarına uygun klinik',
  },
  {
    icon: <Armchair size={24} />,
    title: 'Modern Teknoloji',
    description: 'En yeni teknoloji ve ekipmanlarla konforlu tedavi imkanı',
  },
  {
    icon: <Calendar size={24} />,
    title: 'Kolay Randevu',
    description: 'Online randevu sistemi ile hızlı ve kolay işlem',
  },
]

export default function Home() {
  return (
    <div className="page home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="eyebrow">Sağlıklı Gülüşler, Mutlu Yarınlar</span>
            <h1>
              Gülüşünüzü Önemsiyoruz,
              <br />
              <span className="text-primary">Çünkü Siz Özelsiniz.</span>
            </h1>
            <p className="hero-text">
              Modern teknoloji ve deneyimli ekibimizle, diş sağlığınız için en iyi hizmeti
              sunuyoruz. Sağlıklı ve estetik gülüşler için buradayız.
            </p>
            <div className="hero-buttons">
              <Link to="/randevu" className="btn btn-primary">
                <Calendar size={18} />
                Online Randevu Al
              </Link>
              <Link to="/hizmetlerimiz" className="btn btn-outline">
                <ToothIcon size={18} />
                Hizmetlerimizi İncele
              </Link>
            </div>
            <div className="hero-social-proof">
              <div className="avatar-stack">
                {avatarStack.map((src, i) => (
                  <img key={i} src={src} alt="Mutlu hasta" />
                ))}
              </div>
              <div>
                <strong>1.250+ Mutlu Hasta</strong>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <HeroScene />
            <div className="hero-floating-card">
              <span className="icon-circle filled">
                <ShieldCheck size={22} />
              </span>
              <div>
                <strong>Güvenli &amp; Hijyenik</strong>
                <p>Sterilizasyon standartlarına uygun, güvenli tedavi ortamı</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="feature-strip card">
            {features.map((f) => (
              <div className="feature-item" key={f.title}>
                <span className="icon-circle feature-icon">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2>Sağlıklı Bir Gülüş İçin İlk Adımı Atın</h2>
            <p>Uzman ekibimizle tanışın, size en uygun tedavi planını birlikte belirleyelim.</p>
          </div>
          <Link to="/randevu" className="btn btn-outline-light">
            <Calendar size={18} />
            Online Randevu Al
          </Link>
        </div>
      </section>
    </div>
  )
}
