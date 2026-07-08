'use client';

import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Heart } from 'lucide-react';

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="border-t border-nude-200 bg-nude-50 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-nude-800">baba</span>
              <span className="text-xs text-nude-400">&</span>
              <span className="text-lg font-light tracking-wide text-sage-600">babe</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-nude-600">
              {language === 'en'
                ? 'Curating the finest minimalist essentials for your baby\'s first year. Organic, sustainable, beautiful.'
                : 'انتخابی از بهترین ملزومات مینیمال برای اولین سال زندگی کودک شما. ارگانیک، پایدار، زیبا.'}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nude-700">
              {t('footer.about')}
            </h3>
            <ul className="space-y-2">
              {['about', 'contact', 'faq'].map((key) => (
                <li key={key}>
                  <Link
                    href={`/${key === 'about' ? 'support' : 'support'}`}
                    className="text-sm text-nude-600 transition-colors hover:text-nude-900"
                  >
                    {t(`footer.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nude-700">
              {t('footer.returns')}
            </h3>
            <ul className="space-y-2">
              {['shipping', 'returns', 'privacy'].map((key) => (
                <li key={key}>
                  <Link
                    href="/support"
                    className="text-sm text-nude-600 transition-colors hover:text-nude-900"
                  >
                    {t(`footer.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nude-700">
              {t('footer.language')}
            </h3>
            <LanguageSwitcher />
            <p className="mt-4 text-xs text-nude-400">
              &copy; {new Date().getFullYear()} baba & babe. {t('footer.rights')}.
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-1 border-t border-nude-200 pt-6 text-center text-xs text-nude-400">
          {t('footer.rights')} &copy; {new Date().getFullYear()} baba & babe.
          <Heart className="mx-1 inline h-3 w-3 text-red-300" />
        </div>
      </div>
    </footer>
  );
}
