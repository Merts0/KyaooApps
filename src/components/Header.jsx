import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-glow"></div>
      <div className="header-content">
        <h1 className="header-title">
          <span className="kyaoo-text">KYAOO</span>
          <span className="studio-badge">STUDIO</span>
        </h1>
        <p className="header-tagline">Creativity × Technology</p>
      </div>
    </header>
  )
}

export default Header
