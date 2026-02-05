import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);

  const updateQuantity = (cartItems, productId, action) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === productId) {
        if (action === 'increase') {
          return { ...item, quantity: item.quantity + 1 };
        } else if (action === 'decrease' && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
      }
      return item;
    });
    setCartItem(updatedCart);
  };

  const deleteItem = (productId) => {
    const updatedCart = cartItem.filter(item => item.id !== productId);
    setCartItem(updatedCart);
  };

  const addToCart = (product) => {
    const existingItem = cartItem.find(item => item.id === product.id);
    if (existingItem) {
      updateQuantity(cartItem, product.id, 'increase');
    } else {
      setCartItem([...cartItem, { ...product, quantity: 1 }]);
    }
  };

  return (
    <CartContext.Provider value={{ cartItem, setCartItem, updateQuantity, deleteItem, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
