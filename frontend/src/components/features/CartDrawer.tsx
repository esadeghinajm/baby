'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Minus, Plus, Trash2, Gift } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { cn } from '@/lib/cn';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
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

  const [giftNotes, setGiftNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      )}
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
        style={{ right: dir === 'rtl' ? undefined : '0', left: dir === 'rtl' ? '0' : undefined }}
      >
        <div className="flex items-center justify-between border-b border-nude-200 px-4 py-4">
          <h2 className="text-lg font-semibold text-nude-900">
            {t('cart.title')} ({totalItems})
          </h2>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-nude-500 hover:bg-nude-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="rounded-full bg-nude-100 p-6">
              <Gift className="h-10 w-10 text-nude-400" />
            </div>
            <p className="text-nude-600">{t('cart.empty')}</p>
            <p className="text-sm text-nude-400">{t('cart.emptyHint')}</p>
            <Link href="/products" onClick={onClose}>
              <Button variant="outline">{t('cart.continueShopping')}</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.colorIndex}`}
                    className="flex gap-4 rounded-xl border border-nude-200 p-3"
                  >
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-nude-100">
                      <img
                        src={item.product.images[0]?.url}
                        alt={item.product.images[0]?.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${item.product.id}`}
                        onClick={onClose}
                        className="text-sm font-medium text-nude-900 line-clamp-1 hover:text-nude-600"
                      >
                        {language === 'en' ? item.product.name : item.product.nameFa}
                      </Link>
                      {item.product.colors[item.colorIndex] && (
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <span
                            className="h-3 w-3 rounded-full border border-nude-300"
                            style={{
                              backgroundColor: item.product.colors[item.colorIndex].hex,
                            }}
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
                          ? `${item.product.price.toLocaleString()} T`
                          : `${item.product.price.toLocaleString('fa-IR')} تومان`}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.colorIndex, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-nude-700">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.colorIndex, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-nude-200 text-nude-600 hover:bg-nude-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.colorIndex)}
                          className="text-nude-400 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 space-y-1">
                        <label className="flex items-center gap-2 text-xs text-nude-600">
                          <input
                            type="checkbox"
                            checked={item.giftWrap}
                            onChange={() => toggleGiftWrap(item.product.id, item.colorIndex)}
                            className="rounded border-nude-300 text-nude-500 focus:ring-nude-400"
                          />
                          {t('cart.giftWrap')}
                        </label>
                        {item.giftWrap && (
                          <Textarea
                            placeholder={t('cart.giftNotePlaceholder')}
                            value={giftNotes[`${item.product.id}-${item.colorIndex}`] || item.giftNote}
                            onChange={(e) => {
                              const key = `${item.product.id}-${item.colorIndex}`;
                              setGiftNotes((prev) => ({ ...prev, [key]: e.target.value }));
                              updateGiftNote(item.product.id, item.colorIndex, e.target.value);
                            }}
                            className="min-h-[60px] text-xs"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-nude-200 px-4 py-4">
              <div className="space-y-1.5 text-sm">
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
                <div className="flex justify-between border-t border-nude-200 pt-1.5 text-base font-semibold text-nude-900">
                  <span>{t('cart.finalTotal')}</span>
                  <span>
                    {language === 'en'
                      ? `${finalTotal.toLocaleString()} T`
                      : `${finalTotal.toLocaleString('fa-IR')} تومان`}
                  </span>
                </div>
              </div>
              <Link href="/checkout" onClick={onClose}>
                <Button size="lg" fullWidth className="mt-4">
                  {t('cart.checkout')}
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
