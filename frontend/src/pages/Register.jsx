import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';

// styling
import '../styling/LoginPage.css';
import '../styling/Register.css';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [address1, setAddress1] = useState('');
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
            const res = await fetch(`${API_BASE_URL}/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (res.ok) {
                // Get user id (fetch from backend)
                const userRes = await fetch(`${API_BASE_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                if (!userRes.ok) {
                    setError('Could not retrieve user ID after registration');
                    return;
                }
                // Get user_id from backend (simulate by fetching user_id)
                // For now, backend does not return user_id, so fetch it manually
                const userIdRes = await fetch(`${API_BASE_URL}/get_user_id`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username })
                });
                const userIdData = await userIdRes.json();
                if (!userIdRes.ok || !userIdData.user_id) {
                    setError('Could not retrieve user ID');
                    return;
                }
                // Add address
                const addrRes = await fetch(`${API_BASE_URL}/add_address`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        user_id: userIdData.user_id,
                        address_line1: address1,
                        address_line2: '',
                        city,
                        state,
                        zip
                    })
                });
                if (!addrRes.ok) {
                    setError('Account created, but the address could not be saved');
                    return;
                }
                setSuccess('Account created. Taking you to log in.');
                setTimeout(() => navigate('/login'), 1200);
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch {
            setError('Could not reach the server. Check that it is running.');
        }
    };

    const capitalizeWords = (str) =>
    str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="site-logo">Grocery Customer Portal</Link>
      </header>

      <main className="auth-main">
        <div className="auth-card card">
          <h1 className="page-title">Create an account</h1>

          <form className="auth-form" onSubmit={handleRegister}>
            <div className="field-group">
              <label htmlFor="register-username" className="field-label">Username</label>
              <input id="register-username" type="text" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} required className="field" />
            </div>
            <div className="field-group">
              <label htmlFor="register-password" className="field-label">Password</label>
              <input id="register-password" type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} required className="field" />
            </div>

            <fieldset className="register-address">
              <legend className="register-legend">Delivery address</legend>
              <div className="field-group">
                <label htmlFor="register-street" className="field-label">Street address</label>
                <input id="register-street" type="text" autoComplete="address-line1" value={address1} onChange={e => setAddress1(capitalizeWords(e.target.value))} required className="field" />
              </div>
              <div className="field-group">
                <label htmlFor="register-city" className="field-label">City</label>
                <input id="register-city" type="text" autoComplete="address-level2" value={city} onChange={e => setCity(capitalizeWords(e.target.value))} required className="field" />
              </div>
              <div className="register-row">
                <div className="field-group">
                  <label htmlFor="register-state" className="field-label">State</label>
                  <input id="register-state" type="text" autoComplete="address-level1" placeholder="TX" maxLength={2} value={state} onChange={e => setState(e.target.value.toUpperCase())} required className="field" />
                </div>
                <div className="field-group">
                  <label htmlFor="register-zip" className="field-label">Zip code</label>
                  <input id="register-zip" type="text" inputMode="numeric" autoComplete="postal-code" value={zip} onChange={e => setZip(e.target.value)} required className="field" />
                </div>
              </div>
            </fieldset>

            {error && <p className="form-error" role="alert">{error}</p>}
            {success && <p className="form-success" role="status">{success}</p>}
            <button type="submit" className="btn btn-primary btn-large btn-full">Create account</button>
          </form>
        </div>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </main>
    </div>
  );

}

export default Register;