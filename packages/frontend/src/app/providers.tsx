'use client';

import type { ReactNode } from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { useLanguage } from '@/hooks/useLanguage';

function LayoutInner({ children }: { children: ReactNode }) {
  const { dir, fontClass } = useLanguage();

  return (
    <div dir={dir} className={`${fontClass}`}>
      <Header />
      <main className="min-h-screen-safe">{children}</main>
      <Footer />
      <BottomNav />
      <WhatsAppWidget />
    </div>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <LayoutInner>{children}</LayoutInner>
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
