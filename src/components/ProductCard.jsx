import React, { useState } from 'react'
import './ProductCard.css'

function ProductCard({ product, onPrivacyClick }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-header">
        <div className="product-icon">{product.icon}</div>
        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
      </div>

      <div className={`product-actions ${isHovered ? 'visible' : ''}`}>
        <button className="action-button privacy-btn" onClick={() => onPrivacyClick(product)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Privacy Policy
        </button>
      </div>
    </div>
  )
}

export default ProductCard
