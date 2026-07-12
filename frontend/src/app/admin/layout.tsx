'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/cn';
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Percent,
  Warehouse,
  TicketCheck,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const adminNavItems = [
  { href: '/admin', icon: LayoutDashboard, labelKey: 'admin.dashboard' },
  { href: '/admin/products', icon: Package, labelKey: 'admin.products' },
  { href: '/admin/categories', icon: Tags, labelKey: 'admin.categories' },
  { href: '/admin/orders', icon: ShoppingCart, labelKey: 'admin.orders' },
  { href: '/admin/discounts', icon: Percent, labelKey: 'admin.discounts' },
  { href: '/admin/inventory', icon: Warehouse, labelKey: 'admin.inventory' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { language, t, dir } = useLanguage();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const isAuth = localStorage.getItem('mamani-admin-auth') === 'true';
    if (!isAuth) {
      router.replace('/login');
    } else {
      setChecked(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('mamani-admin-auth');
    router.replace('/login');
  };

  if (!checked) return null;

  return (
    <div className="flex min-h-screen" dir={dir}>
      <aside className="hidden w-64 flex-shrink-0 border-r border-nude-200 bg-white lg:block">
        <div className="flex h-16 items-center justify-between border-b border-nude-200 px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-nude-500" />
            <span className="text-sm font-semibold text-nude-800">{t('admin.dashboard')}</span>
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-lg p-2 text-nude-400 hover:bg-nude-100 hover:text-red-500 transition-colors"
            title={language === 'en' ? 'Logout' : 'خروج'}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        <nav className="space-y-1 p-4">
          {adminNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-nude-100 text-nude-800'
                    : 'text-nude-600 hover:bg-nude-50 hover:text-nude-800'
                )}
              >
                <item.icon className="h-4 w-4" />
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto bg-nude-50">{children}</main>
    </div>
  );
}
