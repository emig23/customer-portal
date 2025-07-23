import React, { useContext, useState } from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';


import '../styling/dashboard.css';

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
            {/* Use the new CSS class for the header */}
            <h1 className="dashboard-header">DASHBOARD</h1>
            
            <button onClick={handleLogout} style={{ position: 'absolute', top: 20, right: 20 }}>Logout</button>
            <button onClick={() => navigate('/cart')} style={{ position: 'absolute', top: 20, right: 100 }}>Cart</button>
            <button onClick={() => navigate('/addresses')} style={{ position: 'absolute', top: 20, right: 180 }}>Addresses</button>

            {/* Use the new container and input classes */}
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
