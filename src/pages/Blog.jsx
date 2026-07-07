import { Link } from 'react-router-dom'
import { Newspaper, ArrowRight } from 'lucide-react'
import './Blog.css'

export default function Blog() {
  return (
    <div className="page blog-page">
      <section className="section blog-placeholder">
        <div className="container blog-placeholder-inner">
          <span className="icon-circle blog-icon">
            <Newspaper size={32} />
          </span>
          <span className="eyebrow">Blog</span>
          <h1>Çok Yakında Burada!</h1>
          <p>
            Diş sağlığı, tedavi yöntemleri ve gülüş bakımı hakkında faydalı içerikler
            hazırlıyoruz. Bizi takipte kalın.
          </p>
          <Link to="/" className="btn btn-primary">
            Ana Sayfaya Dön
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
