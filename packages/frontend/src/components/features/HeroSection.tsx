'use client';

import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  const { language, dir, t } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-nude-100 sm:min-h-[80vh]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=85"
          alt="Minimalist baby nursery flat lay with neutral tones"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nude-900/60 via-nude-900/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-nude-50/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-center px-6 sm:min-h-[80vh]">
        <div className="max-w-lg" style={{ marginRight: dir === 'rtl' ? 'auto' : undefined }}>
          <p className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium tracking-wider text-white backdrop-blur-sm uppercase">
            {t('hero.trust')}
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {language === 'en' ? 'Beautiful' : 'آغازی'}
            <br />
            <span className="text-nude-200">
              {language === 'en' ? 'Beginnings' : 'زیبا'}
            </span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-nude-100 sm:text-lg">
            {t('hero.subtitle')}
          </p>
          <Link href="/products">
            <Button size="lg" className="mt-8 bg-white text-nude-800 hover:bg-nude-100">
              {t('hero.cta')}
              <Arrow className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
