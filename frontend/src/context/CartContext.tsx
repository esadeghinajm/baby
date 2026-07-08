'use client';

import { createContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { CartItem, Product, Discount } from '@/types';
import { calculateCartTotal } from '@/lib/utils';

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  discount: number;
  finalTotal: number;
  appliedDiscount: Discount | null;
  addItem: (product: Product, quantity?: number, colorIndex?: number) => void;
  removeItem: (productId: string, colorIndex: number) => void;
  updateQuantity: (productId: string, colorIndex: number, quantity: number) => void;
  toggleGiftWrap: (productId: string, colorIndex: number) => void;
  updateGiftNote: (productId: string, colorIndex: number, note: string) => void;
  clearCart: () => void;
  applyDiscount: (discount: Discount | null) => void;
}

export const CartContext = createContext<CartContextType>({
  items: [],
  totalItems: 0,
  subtotal: 0,
  discount: 0,
  finalTotal: 0,
  appliedDiscount: null,
  addItem: () => {},
  removeItem: () => {},
  updateQuantity: () => {},
  toggleGiftWrap: () => {},
  updateGiftNote: () => {},
  clearCart: () => {},
  applyDiscount: () => {},
});

const CART_STORAGE_KEY = 'baby-cart';

function calculateDiscountAmount(subtotal: number, discount: Discount | null): number {
  if (!discount) return 0;
  if (discount.type === 'percentage') {
    return Math.round(subtotal * (discount.value / 100));
  }
  return Math.min(discount.value, subtotal);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedDiscount, setAppliedDiscount] = useState<Discount | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const subtotal = calculateCartTotal(items);
  const discount = calculateDiscountAmount(subtotal, appliedDiscount);
  const finalTotal = subtotal - discount;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const addItem = useCallback((product: Product, quantity = 1, colorIndex = 0) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.colorIndex === colorIndex
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.colorIndex === colorIndex
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [
        ...prev,
        { product, quantity: Math.min(quantity, product.stock), colorIndex, giftWrap: false, giftNote: '' },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: string, colorIndex: number) => {
    setItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.colorIndex === colorIndex))
    );
  }, []);

  const updateQuantity = useCallback((productId: string, colorIndex: number, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.colorIndex === colorIndex
          ? { ...item, quantity: Math.max(0, Math.min(quantity, item.product.stock)) }
          : item
      )
    );
  }, []);

  const toggleGiftWrap = useCallback((productId: string, colorIndex: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.colorIndex === colorIndex
          ? { ...item, giftWrap: !item.giftWrap }
          : item
      )
    );
  }, []);

  const updateGiftNote = useCallback((productId: string, colorIndex: number, note: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.colorIndex === colorIndex
          ? { ...item, giftNote: note }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedDiscount(null);
  }, []);

  const applyDiscount = useCallback((discount: Discount | null) => {
    setAppliedDiscount(discount);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        discount,
        finalTotal,
        appliedDiscount,
        addItem,
        removeItem,
        updateQuantity,
        toggleGiftWrap,
        updateGiftNote,
        clearCart,
        applyDiscount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
