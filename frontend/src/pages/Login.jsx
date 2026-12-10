import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';

// styling
import '../styling/LoginPage.css';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (res.ok) {
                // Store session info (simple localStorage for now)
                localStorage.setItem('user', username);
                navigate('/dashboard');
            } else {
                setError(data.error || 'Login failed');
            }
        } catch {
            setError('Could not reach the server. Check that it is running.');
        }
    };

    return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="site-logo">Grocery Customer Portal</Link>
      </header>

      <main className="auth-main">
        <div className="auth-card card">
          <h1 className="page-title">Log in</h1>

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="field-group">
              <label htmlFor="login-username" className="field-label">Username</label>
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="field"
              />
            </div>
            <div className="field-group">
              <label htmlFor="login-password" className="field-label">Password</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="field"
              />
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary btn-large btn-full">Log in</button>
          </form>
        </div>

        <p className="auth-switch">
          New here? <Link to="/register">Create an account</Link> or <Link to="/dashboard">browse as a guest</Link>
        </p>
      </main>
    </div>
  );

}

export default Login;