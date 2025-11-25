import React from 'react'
import './Hero.css'

function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">Yaratıcı Oyun & Uygulama Geliştirme</div>
          <h1 className="hero-title">
            Kyaoo <span className="gradient-text">Studio</span>
          </h1>
          <p className="hero-subtitle">
            Yüksek kaliteli oyun ve uygulamalar geliştiriyoruz. Modern teknoloji ve yaratıcılığın buluştuğu yer.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('games')}>
              Oyunları Keşfet
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              İletişime Geç
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card floating-1">
            <div className="card-icon">🎮</div>
            <div className="card-label">Oyun Dev</div>
          </div>
          <div className="floating-card floating-2">
            <div className="card-icon">📱</div>
            <div className="card-label">App Dev</div>
          </div>
          <div className="floating-card floating-3">
            <div className="card-icon">✨</div>
            <div className="card-label">Innovation</div>
          </div>
          <div className="hero-glow"></div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Aşağı Kaydır</span>
        <div className="scroll-icon">
          <span></span>
        </div>
      </div>
    </section>
  )
}

export default Hero
