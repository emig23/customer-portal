import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
            const res = await fetch('http://localhost:8000/login', {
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
        } catch (err) {
            setError('Network error');
        }
    };

    return (
    <div className="login-container">

      <button className='back-btn-login' onClick={() => window.location.href = '/'}>
        ← Back to Home Page
      </button>

      <h2 className="login-title">Login</h2>
      <form className="login-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="login-input"
        />
        <button type="submit" className="login-button">Login</button>
        {error && <div className="login-error">{error}</div>}
        <p className="login-text">
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </form>
    </div>
  );

}

export default Login;