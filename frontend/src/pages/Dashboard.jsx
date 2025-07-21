import React from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };
    return (
        <div>
            <h1>DASHBOARD</h1>
            <button onClick={handleLogout} style={{ position: 'absolute', top: 20, right: 20 }}>Logout</button>
            <Products />
        </div>
    );
}

export default Dashboard;

