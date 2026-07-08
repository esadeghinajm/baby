'use client';

import { cn } from '@/lib/cn';
import type { AgeStage } from '@/types';
import { useLanguage } from '@/hooks/useLanguage';
import { getAgeStageLabel } from '@/lib/utils';

interface StageFilterProps {
  selected: AgeStage | null;
  onChange: (stage: AgeStage | null) => void;
}

const stages: AgeStage[] = ['0-3m', '3-6m', '6-9m', '9-12m'];

export function StageFilter({ selected, onChange }: StageFilterProps) {
  const { language } = useLanguage();

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onChange(null)}
        className={cn(
          'flex-shrink-0 rounded-full border-2 px-4 py-2 text-xs font-medium transition-all min-h-[36px]',
          selected === null
            ? 'border-nude-500 bg-nude-500 text-white'
            : 'border-nude-200 text-nude-600 hover:border-nude-300'
        )}
      >
        {language === 'en' ? 'All Ages' : 'همه سنین'}
      </button>
      {stages.map((stage) => (
        <button
          key={stage}
          onClick={() => onChange(stage === selected ? null : stage)}
          className={cn(
            'flex-shrink-0 rounded-full border-2 px-4 py-2 text-xs font-medium transition-all min-h-[36px]',
            selected === stage
              ? 'border-nude-500 bg-nude-500 text-white'
              : 'border-nude-200 text-nude-600 hover:border-nude-300'
          )}
        >
          {getAgeStageLabel(stage, language)}
        </button>
      ))}
    </div>
  );
}
