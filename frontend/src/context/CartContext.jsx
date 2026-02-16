import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        { _id: product._id, title: product.title, image: product.images?.[0], price: product.price, quantity }
      ];
    });
  };

  const updateQty = (_id, quantity) => {
    setItems((prev) => prev.map((i) => (i._id === _id ? { ...i, quantity: Math.max(1, quantity) } : i)));
  };

  const removeItem = (_id) => setItems((prev) => prev.filter((i) => i._id !== _id));
  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return { subtotal, count: items.reduce((sum, i) => sum + i.quantity, 0) };
  }, [items]);

  return (
    <CartContext.Provider value={{ items, totals, addToCart, updateQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
