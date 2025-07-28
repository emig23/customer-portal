import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import '../styling/Products.css';

function Products({ search = '', sort=''}) {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const [addedMessage, setAddedMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const getImageSrc = (url) => {
    if (!url || !url.trim()) {
      return 'https://via.placeholder.com/140?text=No+Image';
    }
    if (url.startsWith('http')) {
      return url;
    }
    if (url.includes('/images/')) {
      const cleanUrl = url.startsWith('/') ? url.substring(1) : url;
      return `http://localhost:8000/${cleanUrl}`;
    }
    return `http://localhost:8000/images/${url}`;
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  let sortedProducts = [...filteredProducts];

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
    case 'available':
      sortedProducts = sortedProducts.filter((product) => product.available === true);
      break;
    default:
      break;
  }

   return (
     <div>
       <h2>Available Products</h2>
       {sortedProducts.length === 0 ? (
         <p>No products available.</p>
       ) : (
         <ul className="product-grid">
           {sortedProducts.map((product) => (
             <li key={product.id} className="product-card">
               <img
                 src={getImageSrc(product.image_url)}
                 alt={product.name}
                 className="product-image"
                 onError={(e) => {
                   if(e.target.src.includes('placeholder')) return;
                   e.target.onerror = null;
                   e.target.src = 'https://via.placeholder.com/140?text=No+Image';
                 }}
               /> 

               <div className="product-details">
                 <h3>{product.name}</h3>
                 <div className="product-meta">
                   <span className="product-price">${product.price.toFixed(2)}</span>
                   <button className="circle-add-btn" onClick={() => { addToCart(product); toast.success('Added to cart!'); }}>+</button>
                 </div>
               </div>
             </li>
           ))}
         </ul>
       )}
       <ToastContainer autoClose={1500} />
     </div>
   );

}

export default Products;
