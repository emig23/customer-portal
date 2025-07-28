import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// styling
import '../styling/Register.css';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zip, setZip] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            // Register user
            const res = await fetch('http://localhost:8000/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (res.ok) {
                // Get user id (fetch from backend)
                const userRes = await fetch('http://localhost:8000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                if (!userRes.ok) {
                    setError('Could not retrieve user ID after registration.');
                    return;
                }
                // Get user_id from backend (simulate by fetching user_id)
                // For now, backend does not return user_id, so fetch it manually
                const userIdRes = await fetch('http://localhost:8000/get_user_id', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username })
                });
                const userIdData = await userIdRes.json();
                if (!userIdRes.ok || !userIdData.user_id) {
                    setError('Could not retrieve user ID.');
                    return;
                }
                // Add address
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
                    setError('User created, but address could not be saved.');
                    return;
                }
                setSuccess('Registered! Now login.');
                setTimeout(() => navigate('/login'), 1200);
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (err) {
            setError('Network error');
        }
    };

    const capitalizeWords = (str) =>
    str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return (
    <div className="register-container">

    <button className='back-btn-register' onClick={() => window.location.href = '/'}>
        ← Back to Home Page
    </button>

      <h2 className="register-title">Register</h2>
      <form className="register-form" onSubmit={handleRegister}>
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required className="register-input" />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="register-input" />
        <input type="text" placeholder="Address Line" value={address1} onChange={e => setAddress1(capitalizeWords(e.target.value))} required className="register-input" />
        <input type="text" placeholder="City" value={city} onChange={e => setCity(capitalizeWords(e.target.value))} required className="register-input" />
        <input type="text" placeholder="State" value={state} onChange={e => setState(capitalizeWords(e.target.value))} required className="register-input" />
        <input type="text" placeholder="Zip Code" value={zip} onChange={e => setZip(e.target.value)} required className="register-input" />
        <button type="submit" className="register-button">Register</button>
        {error && <div className="register-error">{error}</div>}
        {success && <div className="register-success">{success}</div>}
      </form>
    </div>
  );

}

export default Register;