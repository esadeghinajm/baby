'use client';

import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Trash2, Minus, Plus, Gift } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export default function CartPage() {
  const { language, dir, t } = useLanguage();
  const {
    items,
    totalItems,
    subtotal,
    discount,
    finalTotal,
    removeItem,
    updateQuantity,
    toggleGiftWrap,
    updateGiftNote,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full bg-nude-100 p-8">
          <ShoppingBag className="h-12 w-12 text-nude-400" />
        </div>
        <h2 className="text-xl font-semibold text-nude-800">{t('cart.empty')}</h2>
        <p className="mt-2 text-sm text-nude-500">{t('cart.emptyHint')}</p>
        <Link href="/products">
          <Button variant="primary" className="mt-6">
            {t('cart.continueShopping')}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/products" className="text-nude-500 hover:text-nude-700">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-semibold text-nude-800">
          {t('cart.title')} ({totalItems})
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.colorIndex}`}
              className="flex gap-4 rounded-2xl border border-nude-200 bg-white p-4"
            >
              <Link
                href={`/products/${item.product.id}`}
                className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-nude-100 sm:h-28 sm:w-28"
              >
                <img
                  src={item.product.images[0]?.url}
                  alt={item.product.images[0]?.alt}
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/products/${item.product.id}`}
                    className="text-sm font-medium text-nude-900 line-clamp-1 hover:text-nude-600"
                  >
                    {language === 'en' ? item.product.name : item.product.nameFa}
                  </Link>
                  {item.product.colors[item.colorIndex] && (
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="h-3 w-3 rounded-full border border-nude-300"
                        style={{ backgroundColor: item.product.colors[item.colorIndex].hex }}
                      />
                      <span className="text-xs text-nude-500">
                        {language === 'en'
                          ? item.product.colors[item.colorIndex].name
                          : item.product.colors[item.colorIndex].nameFa}
                      </span>
                    </div>
                  )}
                  <p className="mt-1 text-sm font-semibold text-nude-800">
                    {language === 'en'
                      ? `${(item.product.price * item.quantity).toLocaleString()} T`
                      : `${(item.product.price * item.quantity).toLocaleString('fa-IR')} تومان`}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.colorIndex, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium text-nude-700">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.colorIndex, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.colorIndex)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-nude-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-2">
                  <label className="flex items-center gap-2 text-xs text-nude-600">
                    <input
                      type="checkbox"
                      checked={item.giftWrap}
                      onChange={() => toggleGiftWrap(item.product.id, item.colorIndex)}
                      className="rounded border-nude-300 text-nude-500 focus:ring-nude-400"
                    />
                    <Gift className="h-3.5 w-3.5" />
                    {t('cart.giftWrap')}
                  </label>
                  {item.giftWrap && (
                    <Textarea
                      placeholder={t('cart.giftNotePlaceholder')}
                      value={item.giftNote}
                      onChange={(e) => updateGiftNote(item.product.id, item.colorIndex, e.target.value)}
                      className="mt-1 min-h-[60px] text-xs"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-2xl border border-nude-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-nude-800">{t('cart.title')}</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between text-nude-600">
              <span>{t('cart.total')}</span>
              <span>
                {language === 'en'
                  ? `${subtotal.toLocaleString()} T`
                  : `${subtotal.toLocaleString('fa-IR')} تومان`}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sage-600">
                <span>{t('cart.discount')}</span>
                <span>
                  -{language === 'en'
                    ? `${discount.toLocaleString()} T`
                    : `${discount.toLocaleString('fa-IR')} تومان`}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-nude-200 pt-3 text-base font-semibold text-nude-900">
              <span>{t('cart.finalTotal')}</span>
              <span>
                {language === 'en'
                  ? `${finalTotal.toLocaleString()} T`
                  : `${finalTotal.toLocaleString('fa-IR')} تومان`}
              </span>
            </div>
          </div>
          <Link href="/checkout">
            <Button size="lg" fullWidth className="mt-6">
              {t('cart.checkout')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
