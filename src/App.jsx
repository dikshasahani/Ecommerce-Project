import React, { useState, useEffect } from 'react';
import './App.css';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import CheckoutForm from './components/CheckoutForm';
import { products } from "./data/products";


function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [userData, setUserData] = useState(null);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('ecomCart');
    const savedUserData = localStorage.getItem('ecomUserData');
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ecomCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('ecomCart');
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSuccess = (formData) => {
    setUserData(formData);
    localStorage.setItem('ecomUserData', JSON.stringify(formData));
    setShowCheckout(false);
    clearCart();
    alert('Order placed successfully! Thank you for your purchase.');
  };

  return (
    <div className="App">
      <header className="header">
        <div className="logo-section">
          <h1>🛍️ E-Commerce Store</h1>
          {userData && (
            <div className="user-greeting">
              Welcome back, {userData.name}!
            </div>
          )}
        </div>
        
        <div className="header-controls">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <Cart 
            cart={cart} 
            totalPrice={totalPrice}
            totalItems={totalItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            clearCart={clearCart}
            onCheckout={() => setShowCheckout(true)}
          />
        </div>
      </header>

      <main className="main-content">
        {showCheckout ? (
          <div className="checkout-page">
            <button 
              className="back-to-shop"
              onClick={() => setShowCheckout(false)}
            >
              ← Back to Shopping
            </button>
            <CheckoutForm 
              totalPrice={totalPrice}
              onSuccess={handleCheckoutSuccess}
              userData={userData}
            />
          </div>
        ) : (
          <>
            <div className="products-header">
              <h2>Our Products</h2>
              <div className="products-stats">
                <span className="total-products">{filteredProducts.length} products found</span>
                {searchTerm && (
                  <button 
                    className="clear-filter"
                    onClick={() => setSearchTerm('')}
                  >
                    Clear Filter
                  </button>
                )}
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))
              ) : (
                <div className="no-results">
                  <h3>No products found for "{searchTerm}"</h3>
                  <p>Try searching for: shirt, jeans, shoes, watch, t-shirt</p>
                  <button 
                    className="back-to-all"
                    onClick={() => setSearchTerm('')}
                  >
                    View All Products
                  </button>
                </div>
              )}
            </div>

            {!searchTerm && filteredProducts.length > 0 && (
              <div className="categories-section">
                <h3>Shop by Category</h3>
                <div className="category-buttons">
                  <button onClick={() => setSearchTerm('shirt')}>👕 Shirts</button>
                  <button onClick={() => setSearchTerm('jeans')}>👖 Jeans</button>
                  <button onClick={() => setSearchTerm('shoes')}>👟 Shoes</button>
                  <button onClick={() => setSearchTerm('watch')}>⌚ Watches</button>
                  <button onClick={() => setSearchTerm('t-shirt')}>👚 T-Shirts</button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>© 2024 E-Commerce Store. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Us</a>
          <a href="#about">About</a>
        </div>
      </footer>
    </div>
  );
}

export default App;