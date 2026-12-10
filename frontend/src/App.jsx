import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './components/products';
import { CartProvider } from './context/CartContext';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Addresses from './pages/Addresses';
import OrderHistory from './pages/OrderHistory';
import { getImageSrc } from './api';

// styling
import './styling/Homepage.css';

const HERO_PRODUCTS = [
  { name: 'Apple', image: '/images/apple.jpg' },
  { name: 'Salmon', image: '/images/salmon.jpg' },
  { name: 'Bread', image: '/images/bread.jpg' },
  { name: 'Banana', image: '/images/banana.jpg' },
  { name: 'Blueberries', image: '/images/blueberries.jpg' },
  { name: 'Orange', image: '/images/orange.jpg' },
];

function Homepage() {
  return (
    <div className="landing">
      <header className="landing-header">
        <span className="site-logo">Grocery Customer Portal</span>
        <Link to="/login" className="btn btn-secondary">Log in</Link>
      </header>

      <main className="landing-hero">
        <div className="landing-copy">
          <h1 className="landing-title">Order groceries for delivery</h1>
          <p className="landing-subtitle">
            Browse produce, pantry staples and seafood, check out to a saved address,
            and choose free standard or $5 express delivery.
          </p>
          <div className="landing-actions">
            <Link to="/dashboard" className="btn btn-primary btn-large">Start shopping</Link>
            <Link to="/register" className="btn btn-secondary btn-large">Create an account</Link>
          </div>
          <p className="landing-note">No account needed to browse. Log in to place an order.</p>
        </div>

        <div className="landing-visual" aria-hidden="true">
          <div className="landing-tiles">
            {HERO_PRODUCTS.map((product) => (
              <div key={product.name} className="landing-tile">
                <img src={getImageSrc(product.image)} alt="" />
              </div>
            ))}
          </div>

          <div className="landing-receipt card">
            <div className="landing-receipt-header">
              <span className="section-title">Order summary</span>
              <span className="meta">4 items</span>
            </div>
            <div className="receipt-lines">
              <div className="receipt-line"><span>Apple × 2</span><span>$1.98</span></div>
              <div className="receipt-line"><span>Salmon × 1</span><span>$12.99</span></div>
              <div className="receipt-line"><span>Blueberries × 1</span><span>$3.75</span></div>
              <div className="receipt-rule" />
              <div className="receipt-line receipt-muted"><span>Tax 8.25%</span><span>$1.54</span></div>
              <div className="receipt-line receipt-muted"><span>Delivery</span><span>$0.00</span></div>
              <div className="receipt-rule" />
              <div className="receipt-line receipt-total"><span>Total</span><span>$20.26</span></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/guest-products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/addresses" element={<Addresses />} />
          <Route path="/orders" element={<OrderHistory />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
