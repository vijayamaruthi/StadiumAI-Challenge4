import { memo } from 'react';
import type { CrowdRecommendation, Language } from '../../types';

interface RecommendationCardProps {
  recommendation: CrowdRecommendation;
  language: Language;
}

function RecommendationCardComponent({ recommendation, language }: RecommendationCardProps) {
  return (
    <li className="rounded-lg border border-zinc-200 p-3 text-sm text-zinc-700">
      {language === 'hi' ? recommendation.hindiMessage : recommendation.message}
    </li>
  );
}

export const RecommendationCard = memo(RecommendationCardComponent);
