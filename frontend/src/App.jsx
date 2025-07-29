import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './components/products';
import { CartProvider } from './context/CartContext';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Addresses from './pages/Addresses';
import OrderHistory from './pages/OrderHistory';

// styling
import './styling/Homepage.css';

function Homepage() {
  return (

    <div className='homepage-container'>
      <h1 className='homepage-title'>
        Grocery Customer Portal
      </h1>

      <div className='button-box'>
        <a href="/login"><button className='homepage-button'>Login</button></a>
        <a href="/register"><button className='homepage-button'>Register</button></a>
        <a href="/dashboard"><button className='homepage-button'>Continue as Guest</button></a>
      </div>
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
