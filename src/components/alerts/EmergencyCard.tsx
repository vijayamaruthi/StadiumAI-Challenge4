import { memo } from 'react';
import type { Language } from '../../types';

interface EmergencyCardProps {
  language: Language;
}

function EmergencyCardComponent({ language }: EmergencyCardProps) {
  return (
    <article className="rounded-lg border border-red-700 bg-red-50 p-3 text-red-950">
      <h3 className="font-black">{language === 'hi' ? 'आपात ड्रिल सक्रिय' : 'Emergency drill active'}</h3>
      <p className="text-sm">
        {language === 'hi'
          ? 'Medical Bay 1, Exit E1 और South Concourse coordination की जांच की जा रही है।'
          : 'Testing Medical Bay 1, Exit E1, and South Concourse coordination.'}
      </p>
    </article>
  );
}

export const EmergencyCard = memo(EmergencyCardComponent);
