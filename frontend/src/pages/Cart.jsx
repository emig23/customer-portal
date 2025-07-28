import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

import '../styling/Cart.css';

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleBackToShop = () => {
    navigate('/dashboard');
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getImageSrc = (url) => {
    if (!url || !url.trim()) {
      return 'https://via.placeholder.com/140?text=No+Image';
    }
    if (url.startsWith('http')) {
      return url;
    }
    if (url.includes('/images/')) {
      const cleanUrl = url.startsWith('/') ? url.substring(1) : url;
      return `http://localhost:8000/${cleanUrl}`;
    }
    return `http://localhost:8000/images/${url}`;
  };

  return (
    <div className="cart-container">

      <button className='back-btn-cart' onClick={() => window.location.href = '/dashboard'}>
        ← Back to Dashboard
      </button>

      <h2 className="cart-title">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <button className="cart-button" onClick={handleBackToShop}>Return to Shopping</button>
        </div>
      ) : (
        <div className="cart-content">
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img
                  src={getImageSrc(item.image_url)}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <strong>{item.name}</strong> - ${item.price.toFixed(2)}
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={e => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    className="cart-quantity-input"
                  />
                  <button onClick={() => removeFromCart(item.id)} className="cart-remove-button">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
          <div className="cart-actions">
            <button onClick={handleCheckout} className="cart-button">Checkout</button>
            <button onClick={clearCart} className="cart-button clear">Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );

}

export default Cart;
