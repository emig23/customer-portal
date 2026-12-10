import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL, getImageSrc, PLACEHOLDER_IMAGE } from '../api';
import Icon from './Icon';

import '../styling/Products.css';

function AddedToCartToast({ name }) {
  return (
    <div className="cart-toast-body">
      <Icon name="check" />
      <span className="cart-toast-text">{name} added to cart</span>
      <Link to="/cart" className="cart-toast-link">View cart</Link>
    </div>
  );
}

function Products({ search = '', sort = '', onClearSearch }) {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setLoadError('Could not load products. Check that the server is running.'))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = (product) => {
    addToCart(product);
    toast(<AddedToCartToast name={product.name} />, {
      className: 'cart-toast',
      icon: false,
      closeButton: false,
      hideProgressBar: true,
    });
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts];

  switch (sort) {
    case 'price-asc':
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sortedProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      break;
  }

   return (
     <div>
       {loading ? (
         <p className="meta">Loading products</p>
       ) : loadError ? (
         <p className="notice">{loadError}</p>
       ) : sortedProducts.length === 0 ? (
         <div className="card empty-state">
           <p>No products match "{search}"</p>
           <button type="button" className="btn btn-secondary" onClick={onClearSearch}>Clear search</button>
         </div>
       ) : (
         <>
           <p className="meta product-count">
             {search ? `${sortedProducts.length} of ${products.length} products` : `${products.length} products`}
           </p>
           <ul className="product-grid">
             {sortedProducts.map((product) => (
               <li key={product.id} className="product-card card">
                 <div className="product-image-tile">
                   <img
                     src={getImageSrc(product.image_url)}
                     alt={product.name}
                     className="product-image"
                     onError={(e) => {
                       e.target.onerror = null;
                       e.target.src = PLACEHOLDER_IMAGE;
                     }}
                   />
                 </div>

                 <div className="product-details">
                   <h2 className="product-name">{product.name}</h2>
                   <div className="product-meta">
                     <span className="price">${product.price.toFixed(2)}</span>
                     <button
                       type="button"
                       className="btn btn-secondary btn-icon"
                       aria-label={`Add ${product.name} to cart`}
                       onClick={() => handleAdd(product)}
                     >
                       <Icon name="plus" />
                     </button>
                   </div>
                 </div>
               </li>
             ))}
           </ul>
         </>
       )}
       <ToastContainer position="bottom-right" autoClose={2500} limit={3} />
     </div>
   );

}

export default Products;
