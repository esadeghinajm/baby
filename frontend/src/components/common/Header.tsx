'use client';

import Link from 'next/link';
import { ShoppingBag, Heart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/lib/cn';
import { categories } from '@/data/categories';
import { useState } from 'react';

export function Header() {
  const { language, t, dir } = useLanguage();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isRtl = dir === 'rtl';

  return (
    <header className="sticky top-0 z-40 hidden border-b border-nude-200 bg-white/95 backdrop-blur-sm md:block">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-nude-800">baba</span>
          <span className="text-xs text-nude-400">&</span>
          <span className="text-xl font-light tracking-wide text-sage-600">babe</span>
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="/products"
            className="text-sm font-medium text-nude-700 transition-colors hover:text-nude-900"
          >
            {t('nav.products')}
          </Link>
          {categories.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="text-sm text-nude-600 transition-colors hover:text-nude-900"
            >
              {language === 'en' ? cat.name : cat.nameFa}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-nude-600 transition-colors hover:bg-nude-100 hover:text-nude-900">
            <Heart className="h-5 w-5" />
          </button>
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-nude-600 transition-colors hover:bg-nude-100 hover:text-nude-900"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-nude-500 text-[10px] font-bold text-white">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
