import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(product);
    // Add animation effect
    const button = document.activeElement;
    if (button) {
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 150);
    }
  };

  return (
    <div className="product-card">
      <div className="product-badge">
        {product.category.toUpperCase()}
      </div>
      
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop';
          }}
        />
        <div className="image-overlay">
          <button 
            className="quick-view-btn"
            onClick={() => alert(`Viewing ${product.name}`)}
          >
            👁️ Quick View
          </button>
        </div>
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating || 4))}
          {'☆'.repeat(5 - Math.floor(product.rating || 4))}
          <span className="rating-count">({product.reviews || 24})</span>
        </div>
        
        <div className="product-footer">
          <div className="price-section">
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
          >
            <span className="cart-icon">🛒</span>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;