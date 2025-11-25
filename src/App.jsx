import React from 'react'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const games = [
    {
      id: 1,
      name: 'AshBall',
      description: 'Heyecan verici bir top oyunu',
      category: 'Oyun',
      icon: '🎮'
    }
  ]

  const apps = [
    {
      id: 2,
      name: 'QRift',
      description: 'QR kod okuma ve oluşturma uygulaması',
      category: 'Uygulama',
      icon: '📱'
    }
  ]

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="products-section">
          <div className="section-header">
            <h2 className="section-title">🎮 Oyunlar</h2>
            <div className="section-divider"></div>
          </div>
          <div className="products-grid">
            {games.map(game => (
              <ProductCard key={game.id} product={game} />
            ))}
          </div>
        </section>

        <section className="products-section">
          <div className="section-header">
            <h2 className="section-title">📱 Uygulamalar</h2>
            <div className="section-divider"></div>
          </div>
          <div className="products-grid">
            {apps.map(app => (
              <ProductCard key={app.id} product={app} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2024 Kyaoo. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  )
}

export default App
