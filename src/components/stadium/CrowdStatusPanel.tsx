import { memo, useMemo } from 'react';
import { uiText } from '../../data/i18n';
import type { Language, StadiumZone } from '../../types';
import { EmptyState } from '../common/EmptyState';
import { CrowdStatus } from './CrowdStatus';

interface CrowdStatusPanelProps {
  zones: StadiumZone[];
  language: Language;
}

function CrowdStatusPanelComponent({ zones, language }: CrowdStatusPanelProps) {
  const text = uiText[language];
  const sortedZones = useMemo(() => zones, [zones]);

  return (
    <section aria-labelledby="crowd-status-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="crowd-status-title" className="text-xl font-black text-ink">
        {text.crowdStatus}
      </h2>
      <div className="mt-4 grid gap-3">
        {sortedZones.length > 0 ? (
          sortedZones.map((zone) => <CrowdStatus key={zone.id} zone={zone} language={language} />)
        ) : (
          <EmptyState>{language === 'hi' ? 'भीड़ डेटा उपलब्ध नहीं है।' : 'Crowd data is not available.'}</EmptyState>
        )}
      </div>
    </section>
  );
}

export const CrowdStatusPanel = memo(CrowdStatusPanelComponent);
