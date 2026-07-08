'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/cn';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductImage } from '@/types';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  selectedColor?: string;
}

export function ProductGallery({ images, productName, selectedColor }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  const filtered = selectedColor
    ? images.filter((img) => !img.color || img.color === selectedColor)
    : images;

  const displayImages = filtered.length > 0 ? filtered : images;

  useEffect(() => {
    setSelectedIndex(0);
  }, [selectedColor]);

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[100px_1fr]">
      <div className="hidden flex-col gap-2 lg:flex">
        {displayImages.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => setSelectedIndex(idx)}
            className={cn(
              'h-20 w-20 overflow-hidden rounded-lg border-2 transition-all',
              selectedIndex === idx ? 'border-nude-500' : 'border-nude-200 hover:border-nude-300'
            )}
          >
            <img
              src={img.url}
              alt={img.alt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <div className="relative aspect-square overflow-hidden rounded-2xl bg-nude-100">
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md backdrop-blur-sm transition-all hover:bg-white md:flex"
        >
          <ChevronLeft className="h-5 w-5 text-nude-700" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-md backdrop-blur-sm transition-all hover:bg-white md:flex"
        >
          <ChevronRight className="h-5 w-5 text-nude-700" />
        </button>

        <div
          className="flex h-full touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {displayImages.map((img, idx) => (
            <div
              key={img.id}
              className="h-full w-full flex-shrink-0 transition-transform duration-300"
              style={{ transform: `translateX(-${selectedIndex * 100}%)` }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="h-full w-full object-cover"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </div>
          ))}
        </div>

        {/* Mobile dots */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 md:hidden">
          {displayImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                'h-2 rounded-full transition-all',
                selectedIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/60'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
