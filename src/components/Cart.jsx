import React, { useState, useEffect } from 'react';
import './Cart.css';

const Cart = ({ cart, totalPrice, totalItems, removeFromCart, updateQuantity, clearCart, onCheckout }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (cart.length > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [cart.length]);

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  return (
    <div className="cart-container">
      <button 
        className={`cart-toggle-btn ${animate ? 'animate' : ''}`}
        onClick={() => setIsCartOpen(!isCartOpen)}
        aria-label={`Shopping cart with ${totalItems} items`}
      >
        <span className="cart-icon">🛒</span>
        <span className="cart-text">Cart</span>
        {totalItems > 0 && (
          <span className="cart-count">{totalItems}</span>
        )}
        {totalPrice > 0 && (
          <span className="cart-total">${totalPrice.toFixed(2)}</span>
        )}
      </button>

      {isCartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
          <div className="cart-dropdown">
            <div className="cart-header">
              <h3>
                Your Shopping Cart
                {totalItems > 0 && (
                  <span className="item-count"> ({totalItems} items)</span>
                )}
              </h3>
              <button 
                className="close-cart"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <p className="empty-cart-text">Add some products to get started!</p>
                <button 
                  className="start-shopping-btn"
                  onClick={() => setIsCartOpen(false)}
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      
                      <div className="cart-item-details">
                        <div className="cart-item-header">
                          <h4 className="cart-item-name">{item.name}</h4>
                          <button 
                            className="remove-item-btn"
                            onClick={() => handleRemove(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            🗑️
                          </button>
                        </div>
                        
                        <p className="cart-item-category">{item.category}</p>
                        
                        <div className="cart-item-controls">
                          <div className="quantity-controls">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="quantity-btn minus"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="quantity">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="quantity-btn plus"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          
                          <div className="price-info">
                            <div className="item-price">${item.price.toFixed(2)} each</div>
                            <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-actions">
                  <button 
                    className="clear-cart-btn"
                    onClick={clearCart}
                  >
                    🗑️ Clear Cart
                  </button>
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>{totalPrice > 50 ? 'FREE' : '$5.00'}</span>
                  </div>
                  <div className="summary-row tax">
                    <span>Tax (10%)</span>
                    <span>${(totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span className="grand-total">
                      ${(totalPrice + (totalPrice > 50 ? 0 : 5) + (totalPrice * 0.1)).toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="shipping-note">
                    {totalPrice < 50 && (
                      <p>Add ${(50 - totalPrice).toFixed(2)} more for free shipping! 🚚</p>
                    )}
                  </div>

                  <button 
                    className="checkout-btn"
                    onClick={onCheckout}
                    disabled={cart.length === 0}
                  >
                    <span className="lock-icon">🔒</span>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;