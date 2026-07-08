'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=85',
    titleEn: ['Beautiful', 'Beginnings'],
    titleFa: ['آغازی', 'زیبا'],
    subtitle: 'hero.subtitle',
    cta: 'hero.cta',
    trust: 'hero.trust',
  },
  {
    image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=1600&q=85',
    titleEn: ['Organic', 'Essentials'],
    titleFa: ['ملزومات', 'ارگانیک'],
    subtitle: 'hero.subtitle',
    cta: 'hero.cta',
    trust: 'hero.trust',
  },
  {
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=1600&q=85',
    titleEn: ['Wooden', 'Toys'],
    titleFa: ['اسباب‌بازی', 'چوبی'],
    subtitle: 'hero.subtitle',
    cta: 'hero.cta',
    trust: 'hero.trust',
  },
  {
    image: 'https://images.unsplash.com/photo-1595503241227-11b025502eb4?w=1600&q=85',
    titleEn: ['Dreamy', 'Nursery'],
    titleFa: ['اتاق کودک', 'رویایی'],
    subtitle: 'hero.subtitle',
    cta: 'hero.cta',
    trust: 'hero.trust',
  },
];

export function HeroSection() {
  const { language, dir, t } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const slide = slides[current];

  return (
    <section
      className="relative min-h-[70vh] overflow-hidden bg-nude-100 sm:min-h-[80vh]"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
          )}
        >
          <img
            src={s.image}
            alt=""
            className="h-full w-full object-cover"
            fetchPriority={i === 0 ? 'high' : undefined}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nude-900/60 via-nude-900/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-nude-50/80 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-center px-6 sm:min-h-[80vh]">
        <div className="max-w-lg" style={{ marginRight: dir === 'rtl' ? 'auto' : undefined }}>
          <p className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium tracking-wider text-white backdrop-blur-sm uppercase">
            {t(slide.trust)}
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {language === 'en' ? slide.titleEn[0] : slide.titleFa[0]}
            <br />
            <span className="text-nude-200">
              {language === 'en' ? slide.titleEn[1] : slide.titleFa[1]}
            </span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-nude-100 sm:text-lg">
            {t(slide.subtitle)}
          </p>
          <Link href="/products">
            <Button size="lg" className="mt-8 bg-white text-nude-800 hover:bg-nude-100">
              {t(slide.cta)}
              <Arrow className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              i === current ? 'w-8 bg-white' : 'w-2 bg-white/50'
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
