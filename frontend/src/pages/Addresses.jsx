import React, { useEffect, useState } from 'react';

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
      setError('Please fill in all required fields.');
      return;
    }
    const userIdRes = await fetch('http://localhost:8000/get_user_id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user })
    });
    const userIdData = await userIdRes.json();
    if (!userIdRes.ok || !userIdData.user_id) {
      setError('Could not get user ID.');
      return;
    }
    const addrRes = await fetch('http://localhost:8000/add_address', {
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
      setError('Could not add address.');
      return;
    }
    setSuccess('Address added!');
    setAddress1(''); setAddress2(''); setCity(''); setState(''); setZip('');
  };

  const handleDeleteAddress = async (id) => {
    if(addresses.length <= 1) {
      setError("You must keep at least one address.");
      return;
    }

    const res = await fetch('http://localhost:8000/delete_address', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address_id: id }),
    });

    if(!res.ok) {
      setError("Failed to delete address.");
      return;
    }

    setSuccess("Address deleted");
  }

  const capitalizeWords = (str) =>
    str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return (
    <div className="address-page-container">

      <h2 className="address-header">Shipping Addresses</h2>

      <button className='back-btn-addresses' onClick={() => window.location.href = '/dashboard'}>
        ← Back to Dashboard
      </button>

      <div className="address-list">
        {addresses.map((addr) => (
          <div key={addr.id} className="address-card">
            <p>
              {addr.address_line1}, {addr.address_line2 && `${addr.address_line2}, `}
              {addr.city}, {addr.state} {addr.zip}
            </p>
            <button
              className="delete-btn"
              onClick={() => handleDeleteAddress(addr.id)}
              disabled={addresses.length <= 1}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <form className="address-form" onSubmit={handleAddAddress}>

        <h3 className="address-subheader">Add New Address</h3>

        <input
          type="text"
          placeholder="Address"
          value={address1}
          onChange={(e) => setAddress1(capitalizeWords(e.target.value))}
          required
        />

        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(capitalizeWords(e.target.value))}
          required
        />
        <input
          type="text"
          placeholder="State"
          value={state}
          onChange={(e) => setState(capitalizeWords(e.target.value))}
          required
        />
        <input
          type="text"
          placeholder="Zip Code"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          required
        />
        <button type="submit">Add Address</button>
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
      </form>
    </div>
  );

}

export default Addresses; 