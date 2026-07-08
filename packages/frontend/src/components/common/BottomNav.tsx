'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid3X3, ShoppingBag, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/hooks/useCart';
import { cn } from '@/lib/cn';

const navItems = [
  { href: '/', icon: Home, labelKey: 'nav.home' },
  { href: '/products', icon: Grid3X3, labelKey: 'nav.categories' },
  { href: '/cart', icon: ShoppingBag, labelKey: 'nav.cart', hasBadge: true },
  { href: '/support', icon: MessageCircle, labelKey: 'nav.support' },
];

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { totalItems } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-nude-200 bg-white/95 backdrop-blur-sm md:hidden">
      <div className="flex items-center justify-around py-1">
        {navItems.map(({ href, icon: Icon, labelKey, hasBadge }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'relative flex flex-col items-center gap-0.5 px-3 py-1.5 transition-colors',
                isActive ? 'text-nude-700' : 'text-nude-400'
              )}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {hasBadge && totalItems > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-nude-500 text-[8px] font-bold text-white">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{t(labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
