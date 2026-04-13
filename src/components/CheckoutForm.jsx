import React, { useState, useEffect } from 'react';
import './CheckoutForm.css';

const CheckoutForm = ({ totalPrice, onSuccess, userData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'India',
    paymentMethod: 'creditCard',
    saveInfo: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (userData) {
      setFormData(prev => ({
        ...prev,
        ...userData,
        saveInfo: true
      }));
    }
  }, [userData]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      if (formData.saveInfo) {
        localStorage.setItem('ecomUserData', JSON.stringify(formData));
      }
      
      onSuccess(formData);
      setIsSubmitting(false);
    }, 1500);
  };

  const orderSummary = {
    subtotal: totalPrice,
    shipping: totalPrice > 50 ? 0 : 5,
    tax: totalPrice * 0.1,
    get total() {
      return this.subtotal + this.shipping + this.tax;
    }
  };

  return (
    <div className="checkout-form-container">
      <div className="checkout-header">
        <h2>Checkout</h2>
        <p className="checkout-subtitle">Complete your purchase</p>
      </div>

      <div className="checkout-content">
        <div className="checkout-main">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h3>🛒 Order Details</h3>
              <div className="order-summary">
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>${orderSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Shipping:</span>
                  <span>
                    {orderSummary.shipping === 0 ? 'FREE' : `$${orderSummary.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="summary-item">
                  <span>Tax (10%):</span>
                  <span>${orderSummary.tax.toFixed(2)}</span>
                </div>
                <div className="summary-total">
                  <span>Total:</span>
                  <span className="total-amount">${orderSummary.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>👤 Contact Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit phone number"
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>📍 Shipping Address</h3>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="address">Street Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your street address"
                    className={errors.address ? 'error' : ''}
                  />
                  {errors.address && <span className="error-message">{errors.address}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <span className="error-message">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="zipCode">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="Enter ZIP code"
                    className={errors.zipCode ? 'error' : ''}
                  />
                  {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="country">Country</label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                  >
                    <option value="India">India</option>
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>💳 Payment Method</h3>
              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="creditCard"
                    checked={formData.paymentMethod === 'creditCard'}
                    onChange={handleChange}
                  />
                  <span className="payment-label">
                    <span className="payment-icon">💳</span>
                    Credit Card
                  </span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleChange}
                  />
                  <span className="payment-label">
                    <span className="payment-icon">🅿️</span>
                    PayPal
                  </span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <span className="payment-label">
                    <span className="payment-icon">💰</span>
                    Cash on Delivery
                  </span>
                </label>
              </div>
            </div>

            <div className="form-section">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleChange}
                />
                <span>Save my information for future purchases</span>
              </label>

              <div className="terms-agreement">
                <p>
                  By clicking "Place Order", you agree to our{' '}
                  <a href="#terms">Terms of Service</a> and{' '}
                  <a href="#privacy">Privacy Policy</a>.
                </p>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="place-order-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="order-icon">✅</span>
                    Place Order - ${orderSummary.total.toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="checkout-sidebar">
          <div className="security-badge">
            <div className="security-icon">🔒</div>
            <h4>Secure Checkout</h4>
            <p>Your information is protected with 256-bit SSL encryption</p>
          </div>

          <div className="support-info">
            <h4>Need Help?</h4>
            <p>📞 Call us: 1-800-ECOMMERCE</p>
            <p>💬 Chat with us 24/7</p>
            <p>✉️ support@ecommerce.com</p>
          </div>

          <div className="shipping-info">
            <h4>Shipping Information</h4>
            <p>📦 Free shipping on orders over $50</p>
            <p>🚚 Estimated delivery: 3-5 business days</p>
            <p>🔄 30-day return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;