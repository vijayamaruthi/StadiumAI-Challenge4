import { uiText } from '../data/i18n';
import type { Language, StadiumZone } from '../types';
import { formatPercent, getZoneName, cn } from '../utils/format';
import { CrowdBadge } from './CrowdBadge';

interface StadiumMapProps {
  zones: StadiumZone[];
  selectedZoneId: string;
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

export function StadiumMap({ zones, selectedZoneId, language, onSelectZone }: StadiumMapProps) {
  const text = uiText[language];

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

        {zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            className={markerClasses(zone, zone.id === selectedZoneId)}
            style={{ left: `${zone.mapPosition.x}%`, top: `${zone.mapPosition.y}%` }}
            aria-pressed={zone.id === selectedZoneId}
            aria-label={`${getZoneName(zone, language)} ${formatPercent(zone.crowdPercentage)} crowd`}
            onClick={() => onSelectZone(zone.id)}
          >
            <span className="block">{getZoneName(zone, language)}</span>
            <span className="mt-1 flex items-center justify-between gap-2">
              <span>{formatPercent(zone.crowdPercentage)}</span>
              <CrowdBadge level={zone.crowdLevel} language={language} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
