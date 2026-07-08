'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart, Share2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { ProductGallery } from '@/components/features/ProductGallery';
import { ColorSwatch } from '@/components/features/ColorSwatch';
import { NotifyMeForm } from '@/components/features/NotifyMeForm';
import { ProductCard } from '@/components/features/ProductCard';
import { DiscountBadge } from '@/components/features/DiscountBadge';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { products } from '@/data/products';
import { useDiscounts } from '@/hooks/useDiscounts';
import { getAgeStageLabel, getStockStatus } from '@/lib/utils';
import { cn } from '@/lib/cn';
import type { OutOfStockNotification } from '@/types';

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { language, dir, t } = useLanguage();
  const { addItem } = useCart();
  const { getApplicableDiscount } = useDiscounts();

  const product = products.find((p) => p.id === id);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.hex);
  const [quantity, setQuantity] = useState(1);

  const discount = product ? getApplicableDiscount(product.id, product.categoryId) : null;
  const isOutOfStock = product?.stock === 0;
  const stockStatus = product ? getStockStatus(product.stock) : null;

  const relatedProducts = useMemo(
    () =>
      product
        ? products
            .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
            .slice(0, 4)
        : [],
    [product]
  );

  if (!product) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <p className="text-nude-500">{t('common.noResults')}</p>
          <Link href="/products">
            <Button variant="outline" className="mt-4">
              {t('common.back')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleNotify = (notification: OutOfStockNotification) => {
    console.log('Notify registration:', notification);
  };

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-nude-500">
          <Link href="/" className="hover:text-nude-700">{t('nav.home')}</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-nude-700">{t('nav.products')}</Link>
          <span>/</span>
          <span className="text-nude-800">{language === 'en' ? product.name : product.nameFa}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <ProductGallery images={product.images} productName={language === 'en' ? product.name : product.nameFa} />

          {/* Product Info */}
          <div className="flex flex-col">
            {product.newArrival && <Badge variant="success" className="mb-2 w-fit">{language === 'en' ? 'New Arrival' : 'جدید'}</Badge>}
            <h1 className="text-2xl font-semibold text-nude-900 sm:text-3xl">
              {language === 'en' ? product.name : product.nameFa}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              {discount ? (
                <>
                  <span className="text-3xl font-bold text-nude-800">
                    {language === 'en'
                      ? `${(product.price - (discount.type === 'percentage' ? Math.round(product.price * discount.value / 100) : discount.value)).toLocaleString()} T`
                      : `${(product.price - (discount.type === 'percentage' ? Math.round(product.price * discount.value / 100) : discount.value)).toLocaleString('fa-IR')} تومان`}
                  </span>
                  <span className="text-lg text-nude-400 line-through">
                    {language === 'en'
                      ? `${product.price.toLocaleString()} T`
                      : `${product.price.toLocaleString('fa-IR')} تومان`}
                  </span>
                  <DiscountBadge discount={discount} />
                </>
              ) : (
                <span className="text-3xl font-bold text-nude-800">
                  {language === 'en'
                    ? `${product.price.toLocaleString()} T`
                    : `${product.price.toLocaleString('fa-IR')} تومان`}
                </span>
              )}
            </div>

            {/* Stock Status */}
            {stockStatus && (
              <div className="mt-3">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium',
                    stockStatus.variant === 'instock' && 'text-sage-600',
                    stockStatus.variant === 'low' && 'text-cream-700',
                    stockStatus.variant === 'outofstock' && 'text-red-500'
                  )}
                >
                  <span
                    className={cn(
                      'h-2 w-2 rounded-full',
                      stockStatus.variant === 'instock' && 'bg-sage-500',
                      stockStatus.variant === 'low' && 'bg-cream-500',
                      stockStatus.variant === 'outofstock' && 'bg-red-500'
                    )}
                  />
                  {stockStatus.label}
                </span>
              </div>
            )}

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-nude-700">{t('product.selectColor')}</p>
                <ColorSwatch colors={product.colors} selected={selectedColor} onChange={setSelectedColor} />
              </div>
            )}

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-nude-800">{t('product.description')}</h3>
              <p className="mt-2 text-sm leading-relaxed text-nude-600">
                {language === 'en' ? product.description : product.descriptionFa}
              </p>
            </div>

            {/* Details */}
            <div className="mt-6 space-y-3 border-t border-nude-200 pt-6">
              {product.material && (
                <div className="flex gap-2 text-sm">
                  <span className="font-medium text-nude-700">{t('product.material')}:</span>
                  <span className="text-nude-600">{language === 'en' ? product.material : product.materialFa}</span>
                </div>
              )}
              {product.careInstructions && (
                <div className="flex gap-2 text-sm">
                  <span className="font-medium text-nude-700">{t('product.careInstructions')}:</span>
                  <span className="text-nude-600">{language === 'en' ? product.careInstructions : product.careInstructionsFa}</span>
                </div>
              )}
              {product.ageStages.length > 0 && (
                <div className="flex gap-2 text-sm">
                  <span className="font-medium text-nude-700">{t('product.filter.ageStage')}:</span>
                  <span className="text-nude-600">
                    {product.ageStages.map((s) => getAgeStageLabel(s, language)).join(', ')}
                  </span>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 space-y-3">
              {!isOutOfStock && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-nude-700">{t('cart.quantity')}:</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium text-nude-700">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {isOutOfStock ? (
                <NotifyMeForm productId={product.id} onNotify={handleNotify} />
              ) : (
                <Button
                  size="lg"
                  fullWidth
                  onClick={() => {
                    const colorIndex = product.colors.findIndex((c) => c.hex === selectedColor);
                    addItem(product, quantity, colorIndex >= 0 ? colorIndex : 0);
                  }}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {t('product.addToCart')}
                </Button>
              )}

              <div className="flex gap-2">
                <Button variant="outline" size="md" fullWidth>
                  <Heart className="h-4 w-4" />
                  {language === 'en' ? 'Wishlist' : 'علاقه‌مندی'}
                </Button>
                <Button variant="ghost" size="md">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-semibold text-nude-800">{t('product.relatedProducts')}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
