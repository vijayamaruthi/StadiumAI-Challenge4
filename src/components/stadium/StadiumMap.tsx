import { memo, useCallback, useMemo } from 'react';
import { uiText } from '../../data/i18n';
import type { Language, StadiumZone } from '../../types';
import { ZoneCard } from './ZoneCard';

interface StadiumMapProps {
  zones: StadiumZone[];
  selectedZoneId: string;
  language: Language;
  onSelectZone: (zoneId: string) => void;
}

function StadiumMapComponent({ zones, selectedZoneId, language, onSelectZone }: StadiumMapProps) {
  const text = uiText[language];
  const handleSelectZone = useCallback((zoneId: string) => onSelectZone(zoneId), [onSelectZone]);
  const mapZones = useMemo(() => zones, [zones]);

  return (
    <section aria-labelledby="stadium-map-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="stadium-map-title" className="text-xl font-black text-ink">
            {text.stadiumMap}
          </h2>
          <p className="text-sm text-zinc-600">{text.problemSolved}</p>
        </div>
        <span className="rounded-md bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-900">{text.liveSimulation}</span>
      </div>

      <div
        className="relative mt-4 min-h-[420px] overflow-hidden rounded-lg border border-emerald-900 bg-field"
        role="img"
        aria-label="Interactive stadium map with selectable crowd zones"
      >
        <div className="absolute left-1/2 top-1/2 h-48 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-emerald-800 bg-emerald-100/80" />
        <div className="absolute left-1/2 top-1/2 h-24 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-700" />
        <div className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 bg-emerald-800/30" />

        {mapZones.map((zone) => (
          <ZoneCard
            key={zone.id}
            zone={zone}
            selected={zone.id === selectedZoneId}
            language={language}
            onSelectZone={handleSelectZone}
          />
        ))}
      </div>
    </section>
  );
}

export const StadiumMap = memo(StadiumMapComponent);
