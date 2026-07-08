'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { useProducts } from '@/hooks/useProducts';
import { HeroSection } from '@/components/features/HeroSection';
import { ProductCard } from '@/components/features/ProductCard';
import { StageFilter } from '@/components/features/StageFilter';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { AgeStage } from '@/types';

export default function HomePage() {
  const { language, dir, t } = useLanguage();
  const { products, updateFilter } = useProducts();
  const [selectedStage, setSelectedStage] = useState<AgeStage | null>(null);
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const handleStageChange = (stage: AgeStage | null) => {
    setSelectedStage(stage);
    updateFilter('ageStage', stage);
  };

  const displayProducts = selectedStage ? products : featuredProducts;

  return (
    <>
      <HeroSection />

      {/* Featured / Filtered Products */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-nude-800 sm:text-3xl">
            {selectedStage
              ? t('hero.forStage').replace('{stage}', selectedStage)
              : t('hero.curated')}
          </h2>
          <Link href="/products">
            <Button variant="ghost" size="sm">
              {t('product.filter.title')}
              <Arrow className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <StageFilter selected={selectedStage} onChange={handleStageChange} />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {displayProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-nude-500">{t('common.noResults')}</p>
          </div>
        )}
      </section>

      {/* Categories Section */}
      <section className="bg-nude-100 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-2xl font-semibold text-nude-800 sm:text-3xl">
            {t('hero.shopByCategory')}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                slug: 'toys',
                img: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&q=80',
                nameKey: 'product.category.toys',
              },
              {
                slug: 'clothing',
                img: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80',
                nameKey: 'product.category.clothing',
              },
              {
                slug: 'nursery',
                img: 'https://images.unsplash.com/photo-1595503241227-11b025502eb4?w=600&q=80',
                nameKey: 'product.category.nursery',
              },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group relative h-48 overflow-hidden rounded-2xl sm:h-56"
              >
                <img
                  src={cat.img}
                  alt={t(cat.nameKey)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nude-900/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-semibold text-white">{t(cat.nameKey)}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {[
            {
              emoji: '🌿',
              titleKey: 'trust.organic',
              descKey: 'trust.organicDesc',
            },
            {
              emoji: '✋',
              titleKey: 'trust.handcrafted',
              descKey: 'trust.handcraftedDesc',
            },
            {
              emoji: '📦',
              titleKey: 'trust.shipping',
              descKey: 'trust.shippingDesc',
            },
          ].map((item) => (
            <div key={item.titleKey} className="rounded-2xl bg-white p-8 shadow-sm">
              <span className="text-4xl">{item.emoji}</span>
              <h3 className="mt-4 text-lg font-semibold text-nude-800">{t(item.titleKey)}</h3>
              <p className="mt-2 text-sm text-nude-500">{t(item.descKey)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
