import React, { createContext, useState, useEffect } from 'react';

// Shared with CartProvider below; only affects hot reload in development.
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

function getUser() {
  return localStorage.getItem('user');
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const user = getUser();
    if (user) {
      const stored = localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  useEffect(() => {
    const user = getUser();
    if (user) {
      localStorage.setItem('cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('cart');
    }
  }, [cart]);

  // Add product to cart (increase quantity if already in cart)
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Clear cart and remove from localStorage (for logout)
  const clearCartAndStorage = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, clearCartAndStorage }}>
      {children}
    </CartContext.Provider>
  );
} 