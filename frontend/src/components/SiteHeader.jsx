import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Icon from './Icon';

import '../styling/SiteHeader.css';

function SiteHeader() {
  const { cart, clearCartAndStorage } = useContext(CartContext);
  const navigate = useNavigate();
  const user = localStorage.getItem('user');

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    localStorage.removeItem('user');
    clearCartAndStorage();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/dashboard" className="site-logo">Grocery Customer Portal</Link>

        <nav className="site-nav" aria-label="Main">
          <NavLink to="/dashboard" className="nav-link">Shop</NavLink>
          {user && <NavLink to="/orders" className="nav-link">Orders</NavLink>}
          {user && <NavLink to="/addresses" className="nav-link">Addresses</NavLink>}
          <NavLink to="/cart" className="nav-link">
            <Icon name="cart" />
            Cart
            <span className="nav-count" aria-label={`${itemCount} items`}>{itemCount}</span>
          </NavLink>
          {user ? (
            <button type="button" className="btn btn-quiet nav-action" onClick={handleLogout}>
              <Icon name="logOut" />
              <span className="nav-action-label">Log out</span>
            </button>
          ) : (
            <Link to="/login" className="btn btn-secondary nav-action">Log in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
