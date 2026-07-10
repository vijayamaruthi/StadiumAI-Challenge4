import { memo, useMemo } from 'react';
import type { CrowdLevel, Language } from '../types';
import { cn } from '../utils/format';

interface CrowdBadgeProps {
  level: CrowdLevel;
  language: Language;
}

const labels: Record<Language, Record<CrowdLevel, string>> = {
  en: {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical'
  },
  hi: {
    low: 'कम',
    medium: 'मध्यम',
    high: 'ज्यादा',
    critical: 'गंभीर'
  }
};

function crowdBadgeClasses(level: CrowdLevel): string {
  return cn(
    'inline-flex items-center rounded-md px-2 py-1 text-xs font-bold',
    level === 'low' && 'bg-emerald-100 text-emerald-900',
    level === 'medium' && 'bg-amber-100 text-amber-950',
    level === 'high' && 'bg-rose-100 text-rose-900',
    level === 'critical' && 'bg-red-700 text-white'
  );
}

function CrowdBadgeComponent({ level, language }: CrowdBadgeProps) {
  const className = useMemo(() => crowdBadgeClasses(level), [level]);

  return <span className={className}>{labels[language][level]}</span>;
}

export const CrowdBadge = memo(CrowdBadgeComponent);
