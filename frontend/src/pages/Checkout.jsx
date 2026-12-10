import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import SiteHeader from '../components/SiteHeader';
import Icon from '../components/Icon';
import '../styling/Checkout.css';

const TAX_RATE = 0.0825;
const DELIVERY_OPTIONS = [
  { name: 'Standard', value: 'standard', cost: 0 },
  { name: 'Express', value: 'express', cost: 5 },
];

const formatMoney = (amount) => `$${amount.toFixed(2)}`;

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const [confirmation, setConfirmation] = useState(null);
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [discountError, setDiscountError] = useState('');
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0].value);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [addressError, setAddressError] = useState('');
  const [addressesLoaded, setAddressesLoaded] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);
  const navigate = useNavigate();

  const user = localStorage.getItem('user');

  useEffect(() => {
    async function fetchAddresses() {
      if (!user) return;
      const userIdRes = await fetch(`${API_BASE_URL}/get_user_id`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user })
      });
      const userIdData = await userIdRes.json();
      if (!userIdRes.ok || !userIdData.user_id) return;
      const addrRes = await fetch(`${API_BASE_URL}/get_addresses`, {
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
      setAddressesLoaded(true);
    }
    fetchAddresses();
  }, [user]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const deliveryCost = DELIVERY_OPTIONS.find(opt => opt.value === delivery)?.cost || 0;
  const discountApplied = Math.min(discount, subtotal);
  const total = subtotal + tax + deliveryCost - discountApplied;

  const handleApplyDiscount = () => {
    if (discountCode.trim().toUpperCase() === 'SAVE10') {
      setDiscount(10);
      setDiscountError('');
    } else {
      setDiscount(0);
      setDiscountError('That code is not valid');
    }
  };

  const handlePlaceOrder = async () => {
    setAddressError('');
    setOrderError('');
    if (!selectedAddress) {
      setAddressError('Choose a delivery address');
      return;
    }
    setPlacingOrder(true);
    try {
      await submitOrder();
    } catch {
      setOrderError('Could not place your order. Check that the server is running and try again.');
    }
    setPlacingOrder(false);
  };

  const submitOrder = async () => {
    const userIdRes = await fetch(`${API_BASE_URL}/get_user_id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user })
    });
    const userIdData = await userIdRes.json();
    if (!userIdRes.ok || !userIdData.user_id) {
      setAddressError('Could not get user ID');
      return;
    }
    const orderRes = await fetch(`${API_BASE_URL}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userIdData.user_id,
        address_id: selectedAddress,
        cart,
        delivery_type: delivery,
        discount_code: discountCode,
        discount_amount: discountApplied,
        subtotal,
        tax,
        delivery_cost: deliveryCost,
        total
      })
    });
    if (!orderRes.ok) {
      setOrderError('Could not place your order. Please try again.');
      return;
    }
    const orderData = await orderRes.json();
    const deliveryAddress = addresses.find(addr => addr.id.toString() === selectedAddress);
    setConfirmation({ orderId: orderData.order_id, address: deliveryAddress });
    clearCart();
  };

  const handleKeepShopping = () => {
    navigate('/dashboard');
  };

  if (confirmation) {
    return (
      <div>
        <SiteHeader />
        <main className="page page-narrow">
          <div className="card confirmation">
            <Icon name="circleCheck" size={32} className="confirmation-icon" />
            <h1 className="page-title">Order placed</h1>
            <p className="confirmation-message">
              Order {confirmation.orderId} will be delivered to {confirmation.address?.address_line1}, {confirmation.address?.city}.
            </p>
            <div className="confirmation-actions">
              <Link to="/orders" className="btn btn-secondary">View orders</Link>
              <button type="button" className="btn btn-primary" onClick={handleKeepShopping}>Keep shopping</button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
  <div>
    <SiteHeader />

    <main className="page">
      <button type="button" className="btn btn-quiet back-link" onClick={() => navigate('/cart')}>
        <Icon name="arrowLeft" />
        Back to cart
      </button>

      <div className="page-header">
        <h1 className="page-title">Checkout</h1>
      </div>

      {cart.length === 0 ? (
        <div className="card empty-state">
          <p>Your cart is empty</p>
          <button type="button" className="btn btn-primary" onClick={handleKeepShopping}>Browse products</button>
        </div>
      ) : (
        <div className="checkout-layout">
          <div className="checkout-sections">
            <section className="card checkout-section">
              <h2 className="section-title">Delivery address</h2>

              {!user && (
                <p className="notice">
                  <Link to="/login">Log in</Link> or <Link to="/register">create an account</Link> to place your order. Your cart will be kept.
                </p>
              )}

              {user && addressesLoaded && addresses.length === 0 && (
                <p className="notice">
                  <Link to="/addresses">Add a delivery address</Link> to place your order.
                </p>
              )}

              {user && addresses.length > 0 && (
                <>
                  <div className="option-list" role="radiogroup" aria-label="Delivery address">
                    {addresses.map(addr => (
                      <label
                        key={addr.id}
                        className={`option ${selectedAddress === addr.id.toString() ? 'option-selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="address"
                          value={addr.id}
                          checked={selectedAddress === addr.id.toString()}
                          onChange={e => setSelectedAddress(e.target.value)}
                        />
                        <span className="option-body">
                          <span className="option-title">
                            {addr.address_line1}{addr.address_line2 && `, ${addr.address_line2}`}
                          </span>
                          <span className="option-detail">{addr.city}, {addr.state} {addr.zip}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <Link to="/addresses" className="checkout-manage">Manage addresses</Link>
                </>
              )}

              {addressError && <p className="form-error" role="alert">{addressError}</p>}
            </section>

            <section className="card checkout-section">
              <h2 className="section-title">Delivery</h2>
              <div className="option-list" role="radiogroup" aria-label="Delivery speed">
                {DELIVERY_OPTIONS.map(opt => (
                  <label
                    key={opt.value}
                    className={`option ${delivery === opt.value ? 'option-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={opt.value}
                      checked={delivery === opt.value}
                      onChange={e => setDelivery(e.target.value)}
                    />
                    <span className="option-body">
                      <span className="option-title">{opt.name}</span>
                    </span>
                    <span className="price option-price">{opt.cost === 0 ? 'Free' : formatMoney(opt.cost)}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="card checkout-section">
              <h2 className="section-title">
                <label htmlFor="discount-code">Discount code</label>
              </h2>
              <div className="discount-row">
                <input
                  id="discount-code"
                  type="text"
                  className={`field ${discountError ? 'field-error' : ''}`}
                  value={discountCode}
                  onChange={e => setDiscountCode(e.target.value)}
                  aria-describedby="discount-message"
                />
                <button type="button" className="btn btn-secondary" onClick={handleApplyDiscount}>Apply</button>
              </div>
              {discountError && <p id="discount-message" className="form-error">{discountError}</p>}
              {discount > 0 && <p id="discount-message" className="form-success">{formatMoney(discountApplied)} off applied</p>}
            </section>
          </div>

          <aside className="card checkout-summary">
            <div className="checkout-summary-header">
              <h2 className="section-title">Order summary</h2>
              <span className="meta">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            </div>

            <div className="receipt-lines">
              {cart.map(item => (
                <div key={item.id} className="receipt-line">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatMoney(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="receipt-rule" />
              <div className="receipt-line receipt-muted"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
              <div className="receipt-line receipt-muted"><span>Tax 8.25%</span><span>{formatMoney(tax)}</span></div>
              <div className="receipt-line receipt-muted"><span>Delivery</span><span>{formatMoney(deliveryCost)}</span></div>
              {discount > 0 && (
                <div className="receipt-line receipt-discount">
                  <span>Discount {discountCode.trim().toUpperCase()}</span><span>-{formatMoney(discountApplied)}</span>
                </div>
              )}
              <div className="receipt-rule" />
              <div className="receipt-line receipt-total"><span>Total</span><span>{formatMoney(total)}</span></div>
            </div>

            {orderError && <p className="form-error" role="alert">{orderError}</p>}

            <button
              type="button"
              className="btn btn-primary btn-large btn-full"
              onClick={handlePlaceOrder}
              disabled={!user || total <= 0 || addresses.length === 0 || !selectedAddress || placingOrder}
            >
              {placingOrder ? 'Placing order' : 'Place order'}
            </button>
          </aside>
        </div>
      )}
    </main>
  </div>
);

  
}

export default Checkout; 