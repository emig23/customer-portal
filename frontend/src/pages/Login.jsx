import React, { use, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        // TODO: replace with real auth logic
        if(username === 'admin' && password === '1234') {
            navigate('/dashboard');
        }
        else {
            alert('Invalid credentials');
        }

    };

    return (
        <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
            <p>
                Don't have an account? <a href="/register">Register here</a>
            </p>
        </form>
    );

}

export default Login;