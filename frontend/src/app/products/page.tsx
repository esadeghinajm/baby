'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/features/ProductCard';
import { StageFilter } from '@/components/features/StageFilter';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { X, SlidersHorizontal } from 'lucide-react';
import type { AgeStage, SensoryMilestone } from '@/types';
import { cn } from '@/lib/cn';

const milestones: { key: SensoryMilestone; labelEn: string; labelFa: string }[] = [
  { key: 'teething', labelEn: 'Teething', labelFa: 'دندان‌گیری' },
  { key: 'sleeping', labelEn: 'Sleeping', labelFa: 'خواب' },
  { key: 'motor-skills', labelEn: 'Motor Skills', labelFa: 'مهارت‌های حرکتی' },
  { key: 'visual', labelEn: 'Visual', labelFa: 'بینایی' },
  { key: 'auditory', labelEn: 'Auditory', labelFa: 'شنوایی' },
  { key: 'tactile', labelEn: 'Tactile', labelFa: 'لامسه' },
];

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6"><p className="text-nude-500">Loading...</p></div>}>
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const { language, t } = useLanguage();
  const { products, filters, updateFilter, resetFilters } = useProducts(
    categoryParam ? { category: `cat-${['clothing', 'toys', 'feeding', 'nursery', 'bath', 'gifts'].indexOf(categoryParam) + 1}` } : {}
  );
  const [showFilters, setShowFilters] = useState(false);

  const categoryMap: Record<string, string> = {
    'cat-1': t('product.category.clothing'),
    'cat-2': t('product.category.toys'),
    'cat-3': t('product.category.feeding'),
    'cat-4': t('product.category.nursery'),
    'cat-5': t('product.category.bath'),
    'cat-6': t('product.category.gifts'),
  };

  const hasFilters = filters.ageStage || filters.category || filters.milestone || filters.search;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-nude-800 sm:text-3xl">
            {filters.category && categoryMap[filters.category]
              ? categoryMap[filters.category]
              : t('nav.products')}
          </h1>
          <p className="mt-1 text-sm text-nude-500">
            {t('product.count').replace('{count}', String(products.length))}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          {t('product.filter.title')}
        </Button>
      </div>

      {/* Age Stage Pills */}
      <StageFilter
        selected={filters.ageStage}
        onChange={(stage) => updateFilter('ageStage', stage)}
      />

      {/* Active Filters */}
      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filters.ageStage && (
            <Badge variant="default">
              {filters.ageStage}
              <button onClick={() => updateFilter('ageStage', null)} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.milestone && (
            <Badge variant="default">
              {milestones.find((m) => m.key === filters.milestone)?.[language === 'en' ? 'labelEn' : 'labelFa']}
              <button onClick={() => updateFilter('milestone', null)} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <button
            onClick={resetFilters}
            className="text-xs text-nude-500 underline hover:text-nude-700"
          >
            {t('product.filter.clear')}
          </button>
        </div>
      )}

      {/* Filter Panel (Mobile Collapsible) */}
      {showFilters && (
        <div className="mt-4 rounded-2xl border border-nude-200 bg-white p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Select
              label={t('product.filter.milestone')}
              value={filters.milestone || ''}
              onChange={(e) => updateFilter('milestone', e.target.value as SensoryMilestone || null)}
              options={milestones.map((m) => ({
                value: m.key,
                label: language === 'en' ? m.labelEn : m.labelFa,
              }))}
              placeholder={t('product.allMilestones')}
            />
            <Select
              label={t('product.filter.sortBy')}
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as 'newest' | 'price-low' | 'price-high')}
              options={[
                { value: 'newest', label: t('product.filter.newest') },
                { value: 'price-low', label: t('product.filter.priceLow') },
                { value: 'price-high', label: t('product.filter.priceHigh') },
              ]}
            />
          </div>
        </div>
      )}

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-nude-500">{t('common.noResults')}</p>
          <Button variant="outline" className="mt-4" onClick={resetFilters}>
            {t('product.filter.clear')}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
