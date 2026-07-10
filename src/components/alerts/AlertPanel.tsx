import { memo, useMemo } from 'react';
import { uiText } from '../../data/i18n';
import type { CrowdRecommendation, Language } from '../../types';
import { EmptyState } from '../common/EmptyState';
import { EmergencyCard } from './EmergencyCard';

interface AlertPanelProps {
  language: Language;
  recommendations: CrowdRecommendation[];
  drillActive: boolean;
  acknowledged: boolean;
  onAcknowledge: () => void;
}

function AlertPanelComponent({ language, recommendations, drillActive, acknowledged, onAcknowledge }: AlertPanelProps) {
  const text = uiText[language];
  const visibleRecommendations = useMemo(() => (acknowledged ? [] : recommendations), [acknowledged, recommendations]);

  return (
    <section aria-labelledby="alerts-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <div className="flex items-center justify-between gap-3">
        <h2 id="alerts-title" className="text-xl font-black text-ink">
          {text.aiAlerts}
        </h2>
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-bold text-zinc-900 hover:border-emerald-700"
          onClick={onAcknowledge}
        >
          {text.acknowledge}
        </button>
      </div>

      <div aria-live="polite" className="mt-4 grid gap-3">
        {drillActive && <EmergencyCard language={language} />}

        {visibleRecommendations.map((item) => (
          <article key={item.zoneId} className="rounded-lg border border-amber-700 bg-amber-50 p-3 text-amber-950">
            <h3 className="font-black">{item.priority.toUpperCase()}</h3>
            <p className="text-sm">{language === 'hi' ? item.hindiMessage : item.message}</p>
          </article>
        ))}

        {!drillActive && visibleRecommendations.length === 0 && <EmptyState tone="success">{text.noAlerts}</EmptyState>}
      </div>
    </section>
  );
}

export const AlertPanel = memo(AlertPanelComponent);
