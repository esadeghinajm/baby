'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/types';
import { cn } from '@/lib/cn';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, dir, t } = useLanguage();
  const { addItem } = useCart();
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const hasDiscount = product.comparePrice && product.comparePrice > product.price;

  return (
    <div
      className={cn(
        'group rounded-2xl border border-nude-200 bg-white transition-all duration-300 hover:shadow-lg',
        isOutOfStock && 'opacity-70'
      )}
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-nude-100">
          <img
            src={product.images[0]?.url}
            alt={product.images[0]?.alt}
            className={cn(
              'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
              isOutOfStock && 'grayscale'
            )}
            loading="lazy"
          />
          <div className="absolute left-3 top-3 flex flex-col gap-1">
            {product.newArrival && <Badge variant="success">{t('product.new')}</Badge>}
            {hasDiscount && <Badge variant="warning">{t('product.sale')}</Badge>}
            {isOutOfStock && <Badge variant="soldout">{t('product.soldOut')}</Badge>}
          </div>
          {isLowStock && !isOutOfStock && (
            <div className="absolute bottom-3 left-3">
              <Badge variant="warning">{language === 'en' ? `Only ${product.stock} left` : `تنها ${product.stock} عدد`}</Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 sm:p-5">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-medium text-nude-900 line-clamp-1">
            {language === 'en' ? product.name : product.nameFa}
          </h3>
          <p className="mt-1 text-xs text-nude-500 line-clamp-1">
            {language === 'en' ? product.description : product.descriptionFa}
          </p>
        </Link>

        {product.colors.length > 0 && (
          <div className="mt-2 flex items-center gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.hex}
                className="block h-3.5 w-3.5 rounded-full border border-nude-300"
                style={{ backgroundColor: color.hex }}
                title={language === 'en' ? color.name : color.nameFa}
              />
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-nude-800">
              {language === 'en'
                ? `${product.price.toLocaleString()} T`
                : `${product.price.toLocaleString('fa-IR')} تومان`}
            </span>
            {product.comparePrice && (
              <span className="text-xs text-nude-400 line-through">
                {language === 'en'
                  ? `${product.comparePrice.toLocaleString()} T`
                  : `${product.comparePrice.toLocaleString('fa-IR')} تومان`}
              </span>
            )}
          </div>
        </div>

        <Button
          size="sm"
          fullWidth
          className="mt-3"
          variant={isOutOfStock ? 'outline' : 'primary'}
          onClick={() => {
            if (!isOutOfStock) addItem(product);
          }}
        >
          {isOutOfStock ? t('product.notifyMe') : <><ShoppingBag className="h-4 w-4" /> {t('product.addToCart')}</>}
        </Button>
      </div>
    </div>
  );
}
