import type { Product } from '@/types';
import { products as seedProducts } from '@/data/products';

const STORAGE_KEY = 'mamani-products';

function loadProducts(): Product[] {
  if (typeof window === 'undefined') return seedProducts;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return seedProducts;
}

function saveProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

let _products: Product[] | null = null;

export function getProducts(): Product[] {
  if (!_products) _products = loadProducts();
  return _products;
}

export function addProduct(product: Product): Product[] {
  const all = getProducts();
  const updated = [...all, product];
  _products = updated;
  saveProducts(updated);
  return updated;
}

export function updateProduct(updated: Product): Product[] {
  const all = getProducts();
  const updatedList = all.map((p) => (p.id === updated.id ? updated : p));
  _products = updatedList;
  saveProducts(updatedList);
  return updatedList;
}

export function deleteProduct(id: string): Product[] {
  const all = getProducts();
  const updated = all.filter((p) => p.id !== id);
  _products = updated;
  saveProducts(updated);
  return updated;
}

export function resetProducts(): Product[] {
  _products = null;
  saveProducts(seedProducts);
  return getProducts();
}
