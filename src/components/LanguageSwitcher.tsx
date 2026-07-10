import { memo, useCallback } from 'react';
import { languageNames } from '../data/i18n';
import type { Language } from '../types';
import { cn } from '../utils/format';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (language: Language) => void;
  label: string;
}

function LanguageSwitcherComponent({ language, onChange, label }: LanguageSwitcherProps) {
  const handleEnglish = useCallback(() => onChange('en'), [onChange]);
  const handleHindi = useCallback(() => onChange('hi'), [onChange]);

  return (
    <div aria-label={label} className="flex items-center gap-2" role="group">
      {(['en', 'hi'] as const).map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={language === item}
          className={cn(
            'rounded-lg border px-3 py-2 text-sm font-bold transition',
            language === item
              ? 'border-emerald-700 bg-emerald-700 text-white'
              : 'border-zinc-300 bg-white text-zinc-900 hover:border-emerald-700'
          )}
          onClick={item === 'en' ? handleEnglish : handleHindi}
        >
          {languageNames[item]}
        </button>
      ))}
    </div>
  );
}

export const LanguageSwitcher = memo(LanguageSwitcherComponent);
