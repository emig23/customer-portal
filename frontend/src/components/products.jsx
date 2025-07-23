import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Products({ search = '' }) {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch('http://localhost:8000/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const getImageSrc = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return process.env.PUBLIC_URL + url;
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Available Products</h2>
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No products available.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <img
                src={getImageSrc(product.image_url)}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/180?text=No+Image';
                }}
              />
              <strong style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{product.name}</strong>
              <div style={{ color: '#555', marginBottom: '0.5rem' }}>
                Price: ${product.price.toFixed(2)}
              </div>
              <div style={{ color: '#888', marginBottom: '1rem' }}>
                {product.stock} left in stock
              </div>
              <button
                onClick={() => addToCart(product)}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  backgroundColor: '#007bff',
                  color: 'white',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#0056b3')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#007bff')}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
