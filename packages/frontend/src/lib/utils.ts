import type { AgeStage } from '@/types';

export function formatPrice(price: number, language: 'en' | 'fa' = 'en'): string {
  const formatted = price.toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US');
  if (language === 'fa') return `${formatted} تومان`;
  return `${formatted} Toman`;
}

export function calculateDiscount(price: number, discountPercent: number): number {
  return Math.round(price * (1 - discountPercent / 100));
}

export function getAgeStageLabel(stage: AgeStage, language: 'en' | 'fa'): string {
  const labels: Record<AgeStage, { en: string; fa: string }> = {
    '0-3m': { en: 'Newborn (0-3 months)', fa: 'نوزاد (۰-۳ ماه)' },
    '3-6m': { en: 'Infant (3-6 months)', fa: 'شیرخوار (۳-۶ ماه)' },
    '6-9m': { en: 'Baby (6-9 months)', fa: 'کودک (۶-۹ ماه)' },
    '9-12m': { en: 'Toddler (9-12 months)', fa: 'نوپا (۹-۱۲ ماه)' },
  };
  return labels[stage][language];
}

export function getStockStatus(stock: number): { label: string; variant: 'instock' | 'low' | 'outofstock' } {
  if (stock === 0) return { label: 'Sold Out', variant: 'outofstock' };
  if (stock <= 5) return { label: `Only ${stock} left`, variant: 'low' };
  return { label: 'In Stock', variant: 'instock' };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function calculateCartTotal(items: { product: { price: number }; quantity: number }[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function getDiscountedPrice(price: number, discountPercent?: number): number {
  if (!discountPercent) return price;
  return Math.round(price * (1 - discountPercent / 100));
}

export function getDefaultImageIndex(product: { colors: { hex: string }[] }, selectedColor?: string): number {
  if (!selectedColor || !product.colors) return 0;
  const idx = product.colors.findIndex((c) => c.hex === selectedColor);
  return idx >= 0 ? idx : 0;
}
