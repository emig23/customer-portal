import React, { useContext, useState } from 'react';
import Products from '../components/products';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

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
            <h1 style={{textAlign: 'center' }}>DASHBOARD</h1>
            <button onClick={handleLogout} style={{ position: 'absolute', top: 20, right: 20 }}>Logout</button>
            <button onClick={() => navigate('/cart')} style={{ position: 'absolute', top: 20, right: 100 }}>Cart</button>
            <button onClick={() => navigate('/addresses')} style={{ position: 'absolute', top: 20, right: 180 }}>Addresses</button>

            <div style={{ margin: '1rem 0' }}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 4,
                        border: '1px solid #ccc'
                    }}
                />
            </div>

            <Products search={searchTerm} />
        </div>
    );
}

export default Dashboard;


