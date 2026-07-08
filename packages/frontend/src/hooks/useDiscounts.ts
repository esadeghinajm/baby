'use client';

import { useState, useMemo, useCallback } from 'react';
import type { Discount, DiscountScope, DiscountType } from '@/types';

const mockDiscounts: Discount[] = [
  {
    id: 'disc-1',
    name: 'Welcome 10% Off',
    scope: 'global',
    type: 'percentage',
    value: 10,
    permanent: true,
    priority: 1,
    active: true,
  },
  {
    id: 'disc-2',
    name: 'Wooden Toys Sale',
    scope: 'category',
    type: 'percentage',
    value: 15,
    categoryId: 'cat-2',
    startDate: '2026-06-01T00:00:00Z',
    endDate: '2026-08-31T00:00:00Z',
    permanent: false,
    priority: 2,
    active: true,
  },
  {
    id: 'disc-3',
    name: 'Swaddle Bundle Deal',
    scope: 'product',
    type: 'fixed',
    value: 100000,
    productId: 'prod-1',
    permanent: true,
    priority: 3,
    active: true,
  },
];

export function useDiscounts() {
  const [discounts, setDiscounts] = useState<Discount[]>(mockDiscounts);

  const activeDiscounts = useMemo(() => discounts.filter((d) => d.active), [discounts]);

  const addDiscount = useCallback((discount: Discount) => {
    setDiscounts((prev) => [...prev, discount]);
  }, []);

  const updateDiscount = useCallback((id: string, updates: Partial<Discount>) => {
    setDiscounts((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }, []);

  const deleteDiscount = useCallback((id: string) => {
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const getApplicableDiscount = useCallback(
    (productId: string, categoryId: string): Discount | null => {
      const sorted = [...activeDiscounts].sort((a, b) => b.priority - a.priority);
      for (const d of sorted) {
        if (d.scope === 'product' && d.productId === productId) return d;
        if (d.scope === 'category' && d.categoryId === categoryId) return d;
        if (d.scope === 'global') return d;
      }
      return null;
    },
    [activeDiscounts]
  );

  return { discounts, activeDiscounts, addDiscount, updateDiscount, deleteDiscount, getApplicableDiscount };
}
