'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'soldout';
  children: ReactNode;
  className?: string;
}

const variants = {
  default: 'bg-nude-100 text-nude-700',
  success: 'bg-sage-100 text-sage-700',
  warning: 'bg-cream-100 text-cream-800',
  danger: 'bg-red-100 text-red-700',
  soldout: 'bg-muted-200 text-muted-600',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
