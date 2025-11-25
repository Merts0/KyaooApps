import React, { useState } from 'react'
import Navigation from './components/Navigation'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductCard from './components/ProductCard'
import Modal from './components/Modal'
import { privacyPolicies } from './data/privacyPolicies'
import './App.css'

function App() {
  const [selectedPrivacy, setSelectedPrivacy] = useState(null)

  const games = [
    {
      id: 1,
      name: 'AshBall',
      description: 'Heyecan verici aksiyonlu oyun deneyimi. Engelleri aşarak yüksek puanlar kazanın.',
      category: 'Oyun',
      icon: '🎮',
      key: 'ashball'
    }
  ]

  const apps = [
    {
      id: 2,
      name: 'QRift',
      description: 'Hızlı, güvenli ve kullanıcı dostu QR kod okuyucu ve oluşturucu.',
      category: 'Uygulama',
      icon: '📱',
      key: 'qrift'
    }
  ]

  const handlePrivacyClick = (product) => {
    setSelectedPrivacy(privacyPolicies[product.key])
  }

  const closePrivacyModal = () => {
    setSelectedPrivacy(null)
  }

  return (
    <div className="app">
      <Navigation />
      <Header />
      <Hero />

      <main className="main-content">
        <section className="products-section" id="games">
          <div className="section-header">
            <h2 className="section-title">🎮 Oyunlar</h2>
            <p className="section-subtitle">Keyifli oyun deneyimleri sizi bekliyor</p>
          </div>
          <div className="products-grid">
            {games.map(game => (
              <ProductCard
                key={game.id}
                product={game}
                onPrivacyClick={handlePrivacyClick}
              />
            ))}
          </div>
        </section>

        <section className="products-section" id="apps">
          <div className="section-header">
            <h2 className="section-title">📱 Uygulamalar</h2>
            <p className="section-subtitle">İşleri basitleştiren modern uygulamalar</p>
          </div>
          <div className="products-grid">
            {apps.map(app => (
              <ProductCard
                key={app.id}
                product={app}
                onPrivacyClick={handlePrivacyClick}
              />
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-content">
            <h2>Kyaoo Hakkında</h2>
            <p>
              Kyaoo Studio, oyun ve uygulama geliştirmede uzmanlaşmış bir yaratıcı ekiptir. Yüksek kalite,
              inovativ tasarım ve kullanıcı deneyimine odaklanarak ürünler geliştiriyoruz.
            </p>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">🚀</div>
                <h3>Yenilik</h3>
                <p>En son teknolojileri kullanarak ileri sosyal ürünler oluşturuyoruz</p>
              </div>
              <div className="value-card">
                <div className="value-icon">✨</div>
                <h3>Kalite</h3>
                <p>Her detaya özen göstererek kusursuz deneyimler sunuyoruz</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🎯</div>
                <h3>Odak</h3>
                <p>Kullanıcı ihtiyaçlarını merkeze alarak ürünler tasarlıyoruz</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-content">
            <h2>İletişime Geçin</h2>
            <p>Sorularınız, geri bildiriminiz veya iş ortaklığı için bizimle iletişime geçin.</p>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-label">E-posta</span>
                <a href="mailto:hello@kyaoo.com">hello@kyaoo.com</a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Web</span>
                <a href="https://kyaoo.com" target="_blank" rel="noopener noreferrer">kyaoo.com</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Kyaoo Studio. Tüm hakları saklıdır.</p>
        </div>
      </footer>

      <Modal
        isOpen={!!selectedPrivacy}
        onClose={closePrivacyModal}
        title={selectedPrivacy?.title}
      >
        <div
          dangerouslySetInnerHTML={{ __html: selectedPrivacy?.content }}
        />
      </Modal>
    </div>
  )
}

export default App
