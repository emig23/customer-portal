import React, { useContext, useState } from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

import '../styling/Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();
    const { clearCartAndStorage } = useContext(CartContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('');

    const handleLogout = () => {
        localStorage.removeItem('user');
        clearCartAndStorage();
        navigate('/');
    };
    
   return (
        <div>
            <div className='dashboard-box'>
                <h1 className='product-header'>Customer Portal</h1>
            </div>

            <h1 className="dashboard-header">DASHBOARD</h1>
            
            <div className="nav-container">
                <button onClick={() => navigate('/orders')} className='nav-button'>Order History</button>
                <button onClick={() => navigate('/addresses')} className="nav-button">Addresses</button>
                <button onClick={() => navigate('/cart')} className="nav-button">Cart</button>
                <button onClick={handleLogout} className="nav-button logout">Logout</button>
            </div>

            <div className='sort-container'>
                <label htmlFor='sort' className='sort-label'>Sort by:</label>
                <select
                    id="sort"
                    className="sort-select"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="">None</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                </select>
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

            <Products search={searchTerm} sort={sortOption}/>
        </div>
    );
}

export default Dashboard;
