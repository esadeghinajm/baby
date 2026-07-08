'use client';

import { cn } from '@/lib/cn';
import type { ProductColor } from '@/types';

interface ColorSwatchProps {
  colors: ProductColor[];
  selected?: string;
  onChange: (hex: string) => void;
}

export function ColorSwatch({ colors, selected, onChange }: ColorSwatchProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => (
        <button
          key={color.hex}
          onClick={() => onChange(color.hex)}
          className={cn(
            'relative h-8 w-8 rounded-full transition-all duration-200',
            'hover:scale-110 active:scale-95',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nude-400 focus-visible:ring-offset-2',
            selected === color.hex && 'ring-2 ring-nude-500 ring-offset-2'
          )}
          style={{ backgroundColor: color.hex }}
          title={color.name}
        >
          {selected === color.hex && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="h-2 w-2 rounded-full bg-white/80" />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
