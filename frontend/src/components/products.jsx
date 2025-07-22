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
    <div>
      <h2>Available Products</h2>
      {filteredProducts.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filteredProducts.map((product) => (
            <li key={product.id} style={{ marginBottom: 20, display: 'flex', alignItems: 'center' }}>
              <img
                src={getImageSrc(product.image_url)}
                alt={product.name}
                style={{ width: 80, height: 80, objectFit: 'cover', marginRight: 16, borderRadius: 8, border: '1px solid #ccc' }}
                onError={e => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/80?text=No+Image'; }}
              />
              <div style={{ flex: 1 }}>
                <strong>{product.name}</strong>
                <div>Price: ${product.price.toFixed(2)}</div>
                <div>{product.stock} left in stock</div>
              </div>
              <button style={{ marginLeft: 10 }} onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Products;
