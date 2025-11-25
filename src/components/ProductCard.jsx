import React from 'react'
import './ProductCard.css'

function ProductCard({ product }) {
  const handlePrivacyClick = () => {
    alert(`${product.name} için Privacy Policy sayfası yakında eklenecek!`)
  }

  return (
    <div className="product-card">
      <div className="product-icon">{product.icon}</div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <span className="product-category">{product.category}</span>
      </div>
      <button className="privacy-button" onClick={handlePrivacyClick}>
        <svg
          className="privacy-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        Privacy Policy
      </button>
    </div>
  )
}

export default ProductCard
