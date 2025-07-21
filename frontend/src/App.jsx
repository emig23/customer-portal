import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './components/products';

function Homepage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h1>Welcome to the Customer Portal – Online Grocery Store</h1>
      <div style={{ margin: '2rem' }}>
        <a href="/login"><button style={{ margin: '1rem' }}>Login</button></a>
        <a href="/register"><button style={{ margin: '1rem' }}>Signup</button></a>
        <a href="/guest-products"><button style={{ margin: '1rem' }}>Continue as Guest</button></a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/guest-products" element={<Products />} />
      </Routes>
    </Router>
  );
}

export default App;
