'use client';

import { cn } from '@/lib/cn';
import type { Discount } from '@/types';

interface DiscountBadgeProps {
  discount: Discount;
  className?: string;
}

export function DiscountBadge({ discount, className }: DiscountBadgeProps) {
  const label =
    discount.type === 'percentage'
      ? `${discount.value}% OFF`
      : `${discount.value.toLocaleString()} T OFF`;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600',
        className
      )}
    >
      {label}
    </span>
  );
}
