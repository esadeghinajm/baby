import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'baba & babe | Minimalist Baby Essentials',
  description:
    'Curating the finest minimalist essentials for your baby\'s first year. Organic, sustainable, and beautiful products for 0-12 months.',
  keywords: ['baby', 'minimalist', 'organic', 'ecommerce', 'newborn', 'baby products'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen-safe font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
