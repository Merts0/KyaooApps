import React, { useState, useEffect } from 'react'
import './Navigation.css'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">KYAOO</span>
          <span className="logo-badge">Studio</span>
        </div>

        <button
          className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li>
            <button onClick={() => scrollToSection('games')}>Oyunlar</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('apps')}>Uygulamalar</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('about')}>Hakkında</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('contact')}>İletişim</button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
