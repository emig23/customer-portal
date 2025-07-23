import React, { useContext, useState } from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

import '../styling/Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();
    const { clearCartAndStorage } = useContext(CartContext);
    const [searchTerm, setSearchTerm] = useState('');

    const handleLogout = () => {
        localStorage.removeItem('user');
        clearCartAndStorage();
        navigate('/');
    };
    
   return (
        <div>
            <h1 className="dashboard-header">DASHBOARD</h1>
            
            <div className="nav-container">
                <button onClick={() => navigate('/addresses')} className="nav-button">Addresses</button>
                <button onClick={() => navigate('/cart')} className="nav-button">Cart</button>
                <button onClick={handleLogout} className="nav-button logout">Logout</button>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>

            <Products search={searchTerm} />
        </div>
    );
}

export default Dashboard;
