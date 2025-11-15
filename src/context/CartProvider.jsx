import { useState, useMemo, useCallback } from "react";
import { CartContext } from "./CartContext";

export function CartProvider({ children }) {
  // cartItems = { productId: quantity }
  const [cartItems, setCartItems] = useState({});

  // Add or update quantity
  const addItem = useCallback((productId, quantity = 1) => {
    setCartItems(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + quantity,
    }));
  }, []);

  // Remove item completely
  const removeItem = useCallback((productId) => {
    setCartItems(prev => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => setCartItems({}), []);

  // Derived value (memoized)
  const totalItemCount = useMemo(() => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{ cartItems, addItem, removeItem, clearCart, totalItemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}
