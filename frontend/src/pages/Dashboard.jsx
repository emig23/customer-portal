import React, { useContext } from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Dashboard() {
    const navigate = useNavigate();
    const { clearCartAndStorage } = useContext(CartContext);
    const handleLogout = () => {
        localStorage.removeItem('user');
        clearCartAndStorage();
        navigate('/');
    };
    return (
        <div>
            <h1>DASHBOARD</h1>
            <button onClick={handleLogout} style={{ position: 'absolute', top: 20, right: 20 }}>Logout</button>
            <button onClick={() => navigate('/cart')} style={{ position: 'absolute', top: 20, right: 100 }}>Cart</button>
            <button onClick={() => navigate('/addresses')} style={{ position: 'absolute', top: 20, right: 180 }}>Addresses</button>
            <Products />
        </div>
    );
}

export default Dashboard;

