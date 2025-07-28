import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import '../styling/Checkout.css';

const TAX_RATE = 0.0825;
const DELIVERY_OPTIONS = [
  { label: 'Standard (Free)', value: 'standard', cost: 0 },
  { label: 'Express ($5.00)', value: 'express', cost: 5 },
];

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [discountError, setDiscountError] = useState('');
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0].value);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [addressError, setAddressError] = useState('');
  const navigate = useNavigate();

  const user = localStorage.getItem('user');

  useEffect(() => {
    async function fetchAddresses() {
      if (!user) return;
      const userIdRes = await fetch('http://localhost:8000/get_user_id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user })
      });
      const userIdData = await userIdRes.json();
      if (!userIdRes.ok || !userIdData.user_id) return;
      const addrRes = await fetch('http://localhost:8000/get_addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userIdData.user_id })
      });
      const addrData = await addrRes.json();
      if (Array.isArray(addrData) && addrData.length > 0) {
        setAddresses(addrData);
        setSelectedAddress(addrData[0].id.toString());
      } else {
        setAddresses([]);
        setSelectedAddress('');
      }
    }
    fetchAddresses();
  }, [user]);

  useEffect(() => {
    if (addresses.length > 0) {
      if (!addresses.some(addr => addr.id.toString() === selectedAddress)) {
        setSelectedAddress(addresses[0].id.toString());
      }
    } else {
      setSelectedAddress('');
    }
  }, [addresses]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const deliveryCost = DELIVERY_OPTIONS.find(opt => opt.value === delivery)?.cost || 0;
  const total = subtotal + tax + deliveryCost - discount;

  const handleApplyDiscount = () => {
    if (discountCode.trim().toUpperCase() === 'SAVE10') {
      setDiscount(10);
      setDiscountError('');
    } else {
      setDiscount(0);
      setDiscountError('Invalid code');
    }
  };

  const handlePlaceOrder = async () => {
    setAddressError('');
    if (!selectedAddress) {
      setAddressError('Please select an address.');
      return;
    }
    const userIdRes = await fetch('http://localhost:8000/get_user_id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user })
    });
    const userIdData = await userIdRes.json();
    if (!userIdRes.ok || !userIdData.user_id) {
      setAddressError('Could not get user ID.');
      return;
    }
    await fetch('http://localhost:8000/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userIdData.user_id,
        address_id: selectedAddress,
        cart,
        delivery_type: delivery,
        discount_code: discountCode,
        discount_amount: discount,
        subtotal,
        tax,
        delivery_cost: deliveryCost,
        total
      })
    });
    setOrderPlaced(true);
    clearCart();
  };

  const handleKeepShopping = () => {
    navigate('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    navigate('/');
  };

  if (orderPlaced) {
    return (
      <div className='order-confirmation'>
        <h2 className='confirmation-title'>Order placed!</h2>
        <p className='confirmation-message'>Thank you for your purchase.</p>

        <div className='confirmation-buttons'>
          <button onClick={handleKeepShopping}>Return to Dashboard</button>
        </div>

      </div>
    );
  }
  return (
  <div className="checkout-container">

    <button className='back-btn-checkout' onClick={() => window.location.href = '/cart'}>
      ← Back to Cart
    </button>

    <h2>Checkout</h2>

    {cart.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <>
        <ul className="checkout-list">
          {cart.map(item => (
            <li key={item.id}>
              {item.name} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
            </li>
          ))}
        </ul>

        {user && addresses.length > 0 && (
          <div className="checkout-section">
            <label>Delivery Address:</label>
            <select
              value={selectedAddress}
              onChange={e => setSelectedAddress(e.target.value)}
            >
              {addresses.map(addr => (
                <option key={addr.id} value={addr.id}>
                  {addr.address_line1}, {addr.address_line2 && addr.address_line2 + ', '}
                  {addr.city}, {addr.state} {addr.zip}
                </option>
              ))}
            </select>
            {addressError && (
              <span className="feedback-msg error">{addressError}</span>
            )}
          </div>
        )}

        <div className="checkout-section discount-row">
          <input
            type="text"
            placeholder="Enter discount code"
            value={discountCode}
            onChange={e => setDiscountCode(e.target.value)}
          />
          <button type="button" onClick={handleApplyDiscount}>Apply</button>
          {discountError && (
            <span className="feedback-msg error">{discountError}</span>
          )}
          {discount > 0 && (
            <span className="feedback-msg success">
              -${discount.toFixed(2)} applied
            </span>
          )}
        </div>

        <div className="checkout-section">
          <label>Delivery:</label>
          <select
            value={delivery}
            onChange={e => setDelivery(e.target.value)}
          >
            {DELIVERY_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <ul>
            <li>Subtotal: ${subtotal.toFixed(2)}</li>
            <li>Tax (8.25%): ${tax.toFixed(2)}</li>
            <li>Delivery: ${deliveryCost.toFixed(2)}</li>
            {discount > 0 && <li>Discount: -${discount.toFixed(2)}</li>}
            <li><strong>Total: ${total.toFixed(2)}</strong></li>
          </ul>
        </div>

        <button
          className="place-order-btn"
          onClick={handlePlaceOrder}
          disabled={total <= 0 || addresses.length === 0 || !selectedAddress}
        >
          Place Order
        </button>
      </>
    )}
  </div>
);

  
}

export default Checkout; 