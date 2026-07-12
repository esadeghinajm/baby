'use client';

import { useState, useMemo } from 'react';
import type { Product, AgeStage, SensoryMilestone } from '@/types';
import { getProducts } from '@/lib/productStore';
import { categories } from '@/data/categories';

interface ProductFilters {
  ageStage: AgeStage | null;
  category: string | null;
  milestone: SensoryMilestone | null;
  search: string;
  sortBy: 'newest' | 'price-low' | 'price-high';
  minPrice: number;
  maxPrice: number;
}

export function useProducts(initialFilters?: Partial<ProductFilters>) {
  const [filters, setFilters] = useState<ProductFilters>({
    ageStage: null,
    category: null,
    milestone: null,
    search: '',
    sortBy: 'newest',
    minPrice: 0,
    maxPrice: Infinity,
    ...initialFilters,
  });

  const filtered = useMemo(() => {
    let result = [...getProducts()];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameFa.includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (filters.ageStage) {
      result = result.filter((p) => p.ageStages.includes(filters.ageStage!));
    }

    if (filters.category) {
      result = result.filter((p) => p.categoryId === filters.category);
    }

    if (filters.milestone) {
      result = result.filter((p) => p.sensoryMilestones.includes(filters.milestone!));
    }

    result = result.filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [filters]);

  const updateFilter = <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      ageStage: null,
      category: null,
      milestone: null,
      search: '',
      sortBy: 'newest',
      minPrice: 0,
      maxPrice: Infinity,
    });
  };

  return { products: filtered, filters, updateFilter, resetFilters };
}
