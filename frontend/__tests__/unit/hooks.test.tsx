import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider } from '@/context/CartContext';
import { useCart } from '@/hooks/useCart';
import type { Product } from '@/types';

const mockProduct: Product = {
  id: 'test-prod-1',
  name: 'Test Product',
  nameFa: 'محصول تست',
  description: 'Test description',
  descriptionFa: 'توضیحات تست',
  price: 100000,
  stock: 10,
  images: [{ id: 'img-1', url: '/test.jpg', alt: 'Test' }],
  colors: [{ hex: '#fff', name: 'White', nameFa: 'سفید' }],
  categoryId: 'cat-1',
  ageStages: ['0-3m'],
  sensoryMilestones: ['tactile'],
  tags: ['test'],
  featured: false,
  newArrival: false,
  createdAt: '2026-01-01T00:00:00Z',
};

function renderUseCart() {
  return renderHook(() => useCart(), {
    wrapper: ({ children }) => <CartProvider>{children}</CartProvider>,
  });
}

describe('useCart', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts with empty cart', () => {
    const { result } = renderUseCart();
    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.subtotal).toBe(0);
  });

  it('adds item to cart', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.totalItems).toBe(1);
    expect(result.current.subtotal).toBe(100000);
  });

  it('increments quantity when adding same item', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.totalItems).toBe(2);
  });

  it('removes item from cart', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);

    act(() => {
      result.current.removeItem(mockProduct.id, 0);
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
  });

  it('updates quantity', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    act(() => {
      result.current.updateQuantity(mockProduct.id, 0, 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.totalItems).toBe(5);
  });

  it('toggles gift wrap', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    expect(result.current.items[0].giftWrap).toBe(false);

    act(() => {
      result.current.toggleGiftWrap(mockProduct.id, 0);
    });

    expect(result.current.items[0].giftWrap).toBe(true);
  });

  it('updates gift note', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    act(() => {
      result.current.updateGiftNote(mockProduct.id, 0, 'Happy Birthday!');
    });

    expect(result.current.items[0].giftNote).toBe('Happy Birthday!');
  });

  it('clears cart', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem({ ...mockProduct, id: 'test-prod-2' });
    });

    expect(result.current.items).toHaveLength(2);

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
  });

  it('caps quantity at stock level', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct, 100);
    });

    expect(result.current.items[0].quantity).toBe(10);
  });

  it('applies discount', () => {
    const { result } = renderUseCart();

    act(() => {
      result.current.addItem(mockProduct);
    });

    expect(result.current.discount).toBe(0);
    expect(result.current.finalTotal).toBe(100000);

    act(() => {
      result.current.applyDiscount({
        id: 'test-disc',
        name: 'Test',
        scope: 'global',
        type: 'percentage',
        value: 10,
        permanent: true,
        priority: 1,
        active: true,
      });
    });

    expect(result.current.discount).toBe(10000);
    expect(result.current.finalTotal).toBe(90000);
  });
});
