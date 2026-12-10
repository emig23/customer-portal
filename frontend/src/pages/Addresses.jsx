import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import SiteHeader from '../components/SiteHeader';

import '../styling/Addresses.css';

function Addresses() {
  const [addresses, setAddresses] = useState([]);
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
      if (Array.isArray(addrData)) {
        setAddresses(addrData);
      }
    }
    fetchAddresses();
  }, [user, success]);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!address1 || !city || !state || !zip) {
      setError('Fill in street, city, state and zip code');
      return;
    }
    try {
      await saveAddress();
    } catch {
      setError('Could not reach the server. Please try again.');
    }
  };

  const saveAddress = async () => {
    const userIdRes = await fetch(`${API_BASE_URL}/get_user_id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user })
    });
    const userIdData = await userIdRes.json();
    if (!userIdRes.ok || !userIdData.user_id) {
      setError('Could not get user ID');
      return;
    }
    const addrRes = await fetch(`${API_BASE_URL}/add_address`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userIdData.user_id,
        address_line1: address1,
        address_line2: address2,
        city,
        state,
        zip
      })
    });
    if (!addrRes.ok) {
      setError('Could not add address');
      return;
    }
    setSuccess('Address saved');
    setAddress1(''); setAddress2(''); setCity(''); setState(''); setZip('');
  };

  const handleDeleteAddress = async (id) => {
    setError('');
    setSuccess('');
    if(addresses.length <= 1) {
      setError("Keep at least one address for checkout");
      return;
    }

    let res;
    try {
      res = await fetch(`${API_BASE_URL}/delete_address`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address_id: id }),
      });
    } catch {
      setError("Could not reach the server. Please try again.");
      return;
    }

    if(!res.ok) {
      setError("Could not delete this address");
      return;
    }

    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
    setSuccess("Address deleted");
  }

  const capitalizeWords = (str) =>
    str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  if (!user) {
    return (
      <div>
        <SiteHeader />
        <main className="page page-narrow">
          <div className="page-header">
            <h1 className="page-title">Addresses</h1>
          </div>
          <p className="notice">
            <Link to="/login">Log in</Link> or <Link to="/register">create an account</Link> to save delivery addresses.
          </p>
        </main>
      </div>
    );
  }

  return (
    <div>
      <SiteHeader />

      <main className="page">
        <div className="page-header">
          <h1 className="page-title">Addresses</h1>
          {addresses.length > 0 && <span className="meta">{addresses.length} saved</span>}
        </div>

        <div className="address-layout">
          <div className="address-list">
            {addresses.map((addr) => (
              <div key={addr.id} className="address-card card">
                <div className="address-text">
                  <span className="address-line">
                    {addr.address_line1}{addr.address_line2 && `, ${addr.address_line2}`}
                  </span>
                  <span className="address-detail">{addr.city}, {addr.state} {addr.zip}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDeleteAddress(addr.id)}
                  disabled={addresses.length <= 1}
                  aria-label={`Delete ${addr.address_line1}`}
                >
                  Delete
                </button>
              </div>
            ))}
            {addresses.length === 1 && (
              <p className="meta address-hint">Keep at least one address for checkout</p>
            )}
          </div>

          <form className="address-form card" onSubmit={handleAddAddress}>
            <h2 className="section-title">Add an address</h2>

            <div className="field-group">
              <label htmlFor="address-street" className="field-label">Street address</label>
              <input
                id="address-street"
                type="text"
                className="field"
                autoComplete="address-line1"
                value={address1}
                onChange={(e) => setAddress1(capitalizeWords(e.target.value))}
                required
              />
            </div>
            <div className="field-group">
              <label htmlFor="address-city" className="field-label">City</label>
              <input
                id="address-city"
                type="text"
                className="field"
                autoComplete="address-level2"
                value={city}
                onChange={(e) => setCity(capitalizeWords(e.target.value))}
                required
              />
            </div>
            <div className="address-row">
              <div className="field-group">
                <label htmlFor="address-state" className="field-label">State</label>
                <input
                  id="address-state"
                  type="text"
                  className="field"
                  autoComplete="address-level1"
                  placeholder="TX"
                  maxLength={2}
                  value={state}
                  onChange={(e) => setState(e.target.value.toUpperCase())}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="address-zip" className="field-label">Zip code</label>
                <input
                  id="address-zip"
                  type="text"
                  inputMode="numeric"
                  className="field"
                  autoComplete="postal-code"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  required
                />
              </div>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {success && <p className="form-success" role="status">{success}</p>}
            <button type="submit" className="btn btn-primary">Save address</button>
          </form>
        </div>
      </main>
    </div>
  );

}

export default Addresses; 