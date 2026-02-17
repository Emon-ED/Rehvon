"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { IProduct, WishlistContextType } from "@/types";

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<IProduct[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("rehvon-wishlist");
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch {
        localStorage.removeItem("rehvon-wishlist");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("rehvon-wishlist", JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product: IProduct) => {
    setItems((prev) => {
      if (prev.find((item) => item._id === product._id)) return prev;
      return [...prev, product];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item._id !== productId));
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => items.some((item) => item._id === productId),
    [items]
  );

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.length;

  return (
    <WishlistContext.Provider
      value={{ items, addItem, removeItem, isInWishlist, clearWishlist, totalItems }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlistContext() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlistContext must be used within WishlistProvider");
  }
  return context;
}
