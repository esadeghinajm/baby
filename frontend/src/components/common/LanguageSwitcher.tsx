'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/cn';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
      className={cn(
        'flex items-center gap-1 rounded-lg border-2 border-nude-200 px-3 py-1.5 text-sm font-medium min-h-[36px]',
        'text-nude-700 transition-colors hover:border-nude-400 hover:bg-nude-50',
        className
      )}
      aria-label="Toggle language"
    >
      <span className={cn(language === 'fa' && 'font-vazir')}>
        {language === 'en' ? 'FA' : 'EN'}
      </span>
    </button>
  );
}
