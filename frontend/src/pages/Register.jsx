import React from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        // TODO: handle storing new users (send to backend)
        alert('Registered! Now login');
        navigate('/');

    };

    return (
        <form onSubmit={handleRegister}>
            <h2>Register</h2>
            <input type="text" placeholder='Userame' required />
            <input type="password" placeholder='Password' required />
            <button type="submit">Register</button>
        </form>
    );

}

export default Register;