import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Laundry Profesional 
              <span className="highlight"> Terpercaya</span>
            </h1>
            <p className="hero-subtitle">
              Cuci, setrika, dan dry cleaning dengan hasil maksimal. 
              Free pickup & delivery area terjangkau.
            </p>
            <div className="hero-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <span>Gratis Antar Jemput</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⏰</span>
                <span>Cepat & Tepat Waktu</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⭐</span>
                <span>Kualitas Terjamin</span>
              </div>
            </div>
            <div className="hero-actions">
              <a href="#order" className="btn btn-primary">
                Pesan Sekarang
              </a>
              <a href="#services" className="btn btn-outline">
                Lihat Layanan
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-card">
              <span className="visual-icon">👕</span>
              <div className="visual-text">
                <strong>1000+</strong>
                <span>Pakaian Dicuci</span>
              </div>
            </div>
            <div className="visual-card">
              <span className="visual-icon">😊</span>
              <div className="visual-text">
                <strong>500+</strong>
                <span>Pelanggan Puas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero