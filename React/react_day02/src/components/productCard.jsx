import React from 'react'

const ProductCard = ({ imageUrl, productName, productDescription, productPrice, category, badge }) => (
  <article className="product-card">
    <div className="product-image-wrap">
      <img className="product-image" src={imageUrl} alt={productName} />
      <span className="product-badge">{badge}</span>
    </div>
    <div className="product-details">
      <p className="product-category">{category}</p>
      <h2>{props.productName}</h2>
      <p className="product-description">{productDescription}</p>
      <div className="product-price-row">
        <span className="product-price-label">Price</span>
        <span className="product-price">{productPrice}</span>
      </div>
    </div>
  </article>
)

export default ProductCard
