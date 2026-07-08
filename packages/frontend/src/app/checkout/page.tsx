'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { CheckoutStepper } from '@/components/features/CheckoutStepper';
import { Button } from '@/components/ui/Button';

export default function CheckoutPage() {
  const { language, t } = useLanguage();
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <h2 className="text-xl font-semibold text-nude-800">{t('cart.empty')}</h2>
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
        <Link href="/cart" className="text-nude-500 hover:text-nude-700">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-semibold text-nude-800">{t('checkout.title')}</h1>
      </div>

      <CheckoutStepper />
    </div>
  );
}
