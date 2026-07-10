import { memo, useCallback, useMemo } from 'react';
import type { Language, StadiumZone } from '../../types';
import { cn, formatPercent, getZoneName } from '../../utils/format';
import { CrowdBadge } from '../CrowdBadge';

interface ZoneCardProps {
  zone: StadiumZone;
  selected: boolean;
  language: Language;
  onSelectZone: (zoneId: string) => void;
}

function markerClasses(zone: StadiumZone, selected: boolean): string {
  return cn(
    'absolute min-w-24 -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2 py-2 text-left text-xs font-bold shadow-panel transition focus-visible:ring-4 focus-visible:ring-emerald-300',
    selected && 'ring-4 ring-teal-300',
    zone.crowdLevel === 'low' && 'border-emerald-700 bg-emerald-50 text-emerald-950',
    zone.crowdLevel === 'medium' && 'border-amber-700 bg-amber-50 text-amber-950',
    zone.crowdLevel === 'high' && 'border-rose-700 bg-rose-50 text-rose-950',
    zone.crowdLevel === 'critical' && 'border-red-800 bg-red-700 text-white'
  );
}

function ZoneCardComponent({ zone, selected, language, onSelectZone }: ZoneCardProps) {
  const zoneName = useMemo(() => getZoneName(zone, language), [language, zone]);
  const crowdPercent = useMemo(() => formatPercent(zone.crowdPercentage), [zone.crowdPercentage]);
  const className = useMemo(() => markerClasses(zone, selected), [selected, zone]);
  const position = useMemo(
    () => ({ left: `${zone.mapPosition.x}%`, top: `${zone.mapPosition.y}%` }),
    [zone.mapPosition.x, zone.mapPosition.y]
  );
  const handleClick = useCallback(() => {
    onSelectZone(zone.id);
  }, [onSelectZone, zone.id]);

  return (
    <button
      type="button"
      className={className}
      style={position}
      aria-pressed={selected}
      aria-label={`${zoneName} ${crowdPercent} crowd`}
      onClick={handleClick}
    >
      <span className="block">{zoneName}</span>
      <span className="mt-1 flex items-center justify-between gap-2">
        <span>{crowdPercent}</span>
        <CrowdBadge level={zone.crowdLevel} language={language} />
      </span>
    </button>
  );
}

export const ZoneCard = memo(ZoneCardComponent);
