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
      description: 'Thrilling action-packed gaming experience. Beat the obstacles and earn high scores.',
      category: 'Game',
      icon: '🎮',
      key: 'ashball'
    }
  ]

  const apps = [
    {
      id: 2,
      name: 'Lunire',
      description: 'A reading and writing platform to discover stories, publish content, and earn rewards.',
      category: 'App',
      icon: '📖',
      key: 'lunire'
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
            <h2 className="section-title">🎮 Games</h2>
            <p className="section-subtitle">Amazing gaming experiences await you</p>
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
            <h2 className="section-title">📱 Apps</h2>
            <p className="section-subtitle">Modern applications that simplify your life</p>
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
            <h2>About Kyaoo</h2>
            <p>
              Kyaoo Studio is a creative team specialized in game and app development. We focus on high quality,
              innovative design, and exceptional user experiences to create products that stand out.
            </p>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">🚀</div>
                <h3>Innovation</h3>
                <p>We leverage cutting-edge technologies to create next-generation products</p>
              </div>
              <div className="value-card">
                <div className="value-icon">✨</div>
                <h3>Quality</h3>
                <p>We pay meticulous attention to every detail to deliver flawless experiences</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🎯</div>
                <h3>Focus</h3>
                <p>We design products with user needs at the center of everything we do</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-content">
            <h2>Get In Touch</h2>
            <p>Have questions, feedback, or partnership opportunities? We'd love to hear from you.</p>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-label">Email</span>
                <a href="mailto:8kyaoo@gmail.com">8kyaoo@gmail.com</a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Web</span>
                <a href="https://kyaoo.net" target="_blank" rel="noopener noreferrer">kyaoo.net</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Kyaoo Studio. All rights reserved.</p>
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
