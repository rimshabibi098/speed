"use client";

import { useState, useEffect, useCallback } from "react";

// Car interface taaki TypeScript errors na de
export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. Load cart from LocalStorage on Mount
  useEffect(() => {
    const savedCart = localStorage.getItem("arm_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error("Cart parse error:", error);
      }
    }
    setIsInitialized(true);
  }, []);

  // 2. Save cart to LocalStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("arm_cart", JSON.stringify(cart));
    }
  }, [cart, isInitialized]);

  // --- Add Item Logic ---
  const addItem = (product: Omit<CartItem, "quantity">) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // Agar gaadi pehle se hai, toh quantity barha do
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Warna nayi entry dalo
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // --- Remove Item Logic ---
  const removeItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // --- Update Quantity ---
  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  // --- Clear Cart ---
  const clearCart = () => setCart([]);

  // --- Calculate Totals ---
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems,
    isInitialized
  };
};