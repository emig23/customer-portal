import React, { useEffect, useState } from 'react';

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

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', padding: 20 }}>
      <h2>Your Addresses</h2>
      <ul>
        {addresses.map(addr => (
          <li key={addr.id}>
            {addr.address_line1}, {addr.address_line2 && addr.address_line2 + ', '}{addr.city}, {addr.state} {addr.zip}
          </li>
        ))}
      </ul>
      <h3>Add New Address</h3>
      <form onSubmit={handleAddAddress}>
        <input type="text" placeholder='Address Line 1' value={address1} onChange={e => setAddress1(e.target.value)} required style={{ display: 'block', width: '100%', marginBottom: 10 }} />
        <input type="text" placeholder='Address Line 2' value={address2} onChange={e => setAddress2(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: 10 }} />
        <input type="text" placeholder='City' value={city} onChange={e => setCity(e.target.value)} required style={{ display: 'block', width: '100%', marginBottom: 10 }} />
        <input type="text" placeholder='State' value={state} onChange={e => setState(e.target.value)} required style={{ display: 'block', width: '100%', marginBottom: 10 }} />
        <input type="text" placeholder='Zip' value={zip} onChange={e => setZip(e.target.value)} required style={{ display: 'block', width: '100%', marginBottom: 10 }} />
        <button type="submit" style={{ width: '100%', marginBottom: 10 }}>Add Address</button>
        {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
        {success && <div style={{ color: 'green', marginBottom: 10 }}>{success}</div>}
      </form>
    </div>
  );
}

export default Addresses; 