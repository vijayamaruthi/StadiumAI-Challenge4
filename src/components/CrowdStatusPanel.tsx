import { uiText } from '../data/i18n';
import type { Language, StadiumZone } from '../types';
import { getCrowdTrendLabel } from '../utils/crowd';
import { formatPercent, getZoneName } from '../utils/format';
import { CrowdBadge } from './CrowdBadge';

interface CrowdStatusPanelProps {
  zones: StadiumZone[];
  language: Language;
}

export function CrowdStatusPanel({ zones, language }: CrowdStatusPanelProps) {
  const text = uiText[language];

  return (
    <section aria-labelledby="crowd-status-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="crowd-status-title" className="text-xl font-black text-ink">
        {text.crowdStatus}
      </h2>
      <div className="mt-4 grid gap-3">
        {zones.map((zone) => (
          <article key={zone.id} className="rounded-lg border border-zinc-200 p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-ink">{getZoneName(zone, language)}</h3>
                <p className="text-sm text-zinc-600">
                  {formatPercent(zone.crowdPercentage)} · {getCrowdTrendLabel(zone.crowdPercentage, language)}
                </p>
              </div>
              <CrowdBadge level={zone.crowdLevel} language={language} />
            </div>
            <div className="mt-3 h-2 rounded-full bg-zinc-100" aria-hidden="true">
              <div
                className="h-2 rounded-full bg-emerald-700"
                style={{ width: `${zone.crowdPercentage}%` }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
