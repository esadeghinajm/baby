import { describe, it, expect } from 'vitest';
import { formatPrice, calculateDiscount, getAgeStageLabel, getStockStatus, generateId, calculateCartTotal, getDiscountedPrice } from '@/lib/utils';

describe('formatPrice', () => {
  it('formats price in English', () => {
    expect(formatPrice(850000, 'en')).toBe('850,000 Toman');
  });

  it('formats price in Persian', () => {
    const result = formatPrice(850000, 'fa');
    expect(result).toContain('تومان');
  });

  it('handles zero', () => {
    expect(formatPrice(0, 'en')).toBe('0 Toman');
  });
});

describe('calculateDiscount', () => {
  it('calculates 10% discount', () => {
    expect(calculateDiscount(100000, 10)).toBe(90000);
  });

  it('calculates 50% discount', () => {
    expect(calculateDiscount(200000, 50)).toBe(100000);
  });

  it('handles 0% discount', () => {
    expect(calculateDiscount(100000, 0)).toBe(100000);
  });

  it('rounds to nearest integer', () => {
    expect(calculateDiscount(1000, 33)).toBe(670);
  });
});

describe('getAgeStageLabel', () => {
  it('returns English label for 0-3m', () => {
    expect(getAgeStageLabel('0-3m', 'en')).toBe('Newborn (0-3 months)');
  });

  it('returns Persian label for 6-9m', () => {
    const label = getAgeStageLabel('6-9m', 'fa');
    expect(label).toContain('ماه');
  });
});

describe('getStockStatus', () => {
  it('returns out of stock for 0', () => {
    expect(getStockStatus(0)).toEqual({ label: 'Sold Out', variant: 'outofstock' });
  });

  it('returns low stock for <= 5', () => {
    const result = getStockStatus(3);
    expect(result.variant).toBe('low');
    expect(result.label).toContain('3');
  });

  it('returns in stock for > 5', () => {
    expect(getStockStatus(10)).toEqual({ label: 'In Stock', variant: 'instock' });
  });
});

describe('generateId', () => {
  it('generates unique ids', () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });

  it('returns a string', () => {
    expect(typeof generateId()).toBe('string');
  });
});

describe('calculateCartTotal', () => {
  it('calculates total for multiple items', () => {
    const items = [
      { product: { price: 1000 }, quantity: 2 },
      { product: { price: 500 }, quantity: 3 },
    ];
    expect(calculateCartTotal(items)).toBe(3500);
  });

  it('returns 0 for empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });
});

describe('getDiscountedPrice', () => {
  it('applies discount percentage', () => {
    expect(getDiscountedPrice(100000, 20)).toBe(80000);
  });

  it('returns original price when no discount', () => {
    expect(getDiscountedPrice(100000)).toBe(100000);
  });
});
