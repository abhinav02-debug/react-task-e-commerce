import { useState, useCallback } from 'react';

export const useCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const addToCart = useCallback((product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    setCartCount(prev => prev + 1);
    setCartTotal(prev => prev + product.price);
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => {
      const item = prev.find(item => item.id === productId);
      if (!item) return prev;
      
      setCartCount(count => count - item.quantity);
      setCartTotal(total => total - (item.price * item.quantity));
      
      return prev.filter(item => item.id !== productId);
    });
  }, []);

  return {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart
  };
};