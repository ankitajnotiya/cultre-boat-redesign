"use client";

import { createContext, useContext, useState } from "react";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [items, setItems] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);

  function addToBag(product, quantity = 1) {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { ...product, quantity }];
    });
    setBagOpen(true);
  }

  function updateQuantity(id, quantity) {
    setItems((current) => quantity < 1
      ? current.filter((item) => item.id !== id)
      : current.map((item) => item.id === id ? { ...item, quantity } : item));
  }

  const count = items.reduce((total, item) => total + item.quantity, 0);
  const value = { items, count, bagOpen, setBagOpen, addToBag, updateQuantity };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
