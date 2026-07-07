import { Linkedin, Instagram, Facebook, Armchair, ShieldCheck, Monitor, Wifi } from 'lucide-react'
import Avatar from '../components/Avatar.jsx'
import { doctors } from '../data/doctors.js'
import './Doctors.css'

const bottomFeatures = [
  { icon: Armchair, title: 'Konforlu Ortam', description: 'Rahat ve modern tedavi odaları ile konforlu bir deneyim sunuyoruz.' },
  { icon: ShieldCheck, title: 'Hijyen & Sterilizasyon', description: 'Uluslararası standartlarda hijyen ve sterilizasyon uyguluyoruz.' },
  { icon: Monitor, title: 'Dijital Röntgen', description: 'Düşük radyasyonlu dijital röntgen ile net ve hızlı görüntüleme.' },
  { icon: Wifi, title: 'Teknolojik Altyapı', description: 'Akıllı sistemler ve son teknoloji ile etkili çözümler sağlıyoruz.' },
]

export default function Doctors() {
  return (
    <div className="page doctors-page">
      <section className="section doctors-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Uzman Kadromuz</span>
            <h2>Alanında Deneyimli Diş Hekimlerimiz</h2>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor, i) => (
              <div className="doctor-card card" key={doctor.name}>
                <div className="doctor-avatar">
                  <Avatar name={doctor.name} index={i} />
                </div>
                <div className="doctor-card-body">
                  <h3>{doctor.name}</h3>
                  <span className="text-primary doctor-title">{doctor.title}</span>
                  <p>{doctor.description}</p>
                  <div className="doctor-social">
                    <a href="#" aria-label="Linkedin"><Linkedin size={16} /></a>
                    <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
                    <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="doctors-bottom-strip">
        <div className="container doctors-bottom-grid">
          {bottomFeatures.map((f) => (
            <div className="doctor-feature" key={f.title}>
              <span className="icon-circle">
                <f.icon size={20} />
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
