'use client';

import type { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-6 sm:p-8',
};

export function Card({ className, children, hover = false, padding = 'md', ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-nude-200 bg-white shadow-sm',
        hover && 'transition-shadow duration-200 hover:shadow-md',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
