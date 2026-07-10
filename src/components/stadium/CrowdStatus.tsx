import { memo, useMemo } from 'react';
import type { Language, StadiumZone } from '../../types';
import { getCrowdTrendLabel } from '../../utils/crowd';
import { formatPercent, getZoneName } from '../../utils/format';
import { CrowdBadge } from '../CrowdBadge';

interface CrowdStatusProps {
  zone: StadiumZone;
  language: Language;
}

function CrowdStatusComponent({ zone, language }: CrowdStatusProps) {
  const zoneName = useMemo(() => getZoneName(zone, language), [language, zone]);
  const crowdPercent = useMemo(() => formatPercent(zone.crowdPercentage), [zone.crowdPercentage]);
  const trendLabel = useMemo(() => getCrowdTrendLabel(zone.crowdPercentage, language), [language, zone.crowdPercentage]);
  const width = useMemo(() => ({ width: `${zone.crowdPercentage}%` }), [zone.crowdPercentage]);

  return (
    <article className="rounded-lg border border-zinc-200 p-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-ink">{zoneName}</h3>
          <p className="text-sm text-zinc-600">
            {crowdPercent} · {trendLabel}
          </p>
        </div>
        <CrowdBadge level={zone.crowdLevel} language={language} />
      </div>
      <div className="mt-3 h-2 rounded-full bg-zinc-100" aria-hidden="true">
        <div className="h-2 rounded-full bg-emerald-700" style={width} />
      </div>
    </article>
  );
}

export const CrowdStatus = memo(CrowdStatusComponent);
