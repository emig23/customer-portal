import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { getImageSrc } from '../api';
import SiteHeader from '../components/SiteHeader';
import Icon from '../components/Icon';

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
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <SiteHeader />

      <main className="page">
        <button type="button" className="btn btn-quiet back-link" onClick={handleBackToShop}>
          <Icon name="arrowLeft" />
          Continue shopping
        </button>

        <div className="page-header">
          <h1 className="page-title">Your cart</h1>
          {cart.length > 0 && <span className="meta">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>}
        </div>

        {cart.length === 0 ? (
          <div className="card empty-state">
            <p>Your cart is empty</p>
            <button type="button" className="btn btn-primary" onClick={handleBackToShop}>Browse products</button>
          </div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-list card">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={getImageSrc(item.image_url)} alt="" />
                  </div>

                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="meta">${item.price.toFixed(2)} each</span>
                  </div>

                  <div className="cart-stepper">
                    <button
                      type="button"
                      className="btn btn-quiet btn-icon"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Icon name="minus" />
                    </button>
                    <span className="cart-quantity" aria-label={`${item.name} quantity`}>{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-quiet btn-icon"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Icon name="plus" />
                    </button>
                  </div>

                  <span className="price cart-line-total">${(item.price * item.quantity).toFixed(2)}</span>

                  <button
                    type="button"
                    className="btn btn-quiet btn-icon cart-remove"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Icon name="trash" />
                  </button>
                </li>
              ))}
            </ul>

            <aside className="cart-summary card">
              <h2 className="section-title">Summary</h2>
              <div className="receipt-lines">
                <div className="receipt-line receipt-total"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
              </div>
              <p className="cart-summary-note">Tax and delivery are added at checkout</p>
              <button type="button" onClick={handleCheckout} className="btn btn-primary btn-large btn-full">Checkout</button>
              <button type="button" onClick={clearCart} className="btn btn-quiet btn-full">Clear cart</button>
            </aside>
          </div>
        )}
      </main>
    </div>
  );

}

export default Cart;
