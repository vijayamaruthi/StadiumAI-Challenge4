import { type ChangeEvent, memo, useCallback, useEffect, useMemo, useState } from 'react';
import { uiText } from '../data/i18n';
import type { Language, NavigationPoint, RouteResult, StadiumZone } from '../types';
import { calculateRoute, listDestinationOptions, routeToText } from '../utils/navigation';
import { EmptyState } from './common/EmptyState';
import { LoadingSpinner } from './common/LoadingSpinner';

interface NavigationPanelProps {
  language: Language;
  points: NavigationPoint[];
  zones: StadiumZone[];
  selectedZoneId: string;
}

function NavigationPanelComponent({ language, points, zones, selectedZoneId }: NavigationPanelProps) {
  const text = uiText[language];
  const selectedPoint = useMemo(() => points.find((point) => point.zoneId === selectedZoneId) ?? points[0], [points, selectedZoneId]);
  const destinations = useMemo(() => listDestinationOptions(points), [points]);
  const [startId, setStartId] = useState(selectedPoint.id);
  const [destinationId, setDestinationId] = useState('exit-e1');
  const [accessibleOnly, setAccessibleOnly] = useState(true);
  const [isCalculating, setIsCalculating] = useState(false);
  const [route, setRoute] = useState<RouteResult | null>(() =>
    calculateRoute(selectedPoint.id, 'exit-e1', points, zones, true)
  );

  useEffect(() => {
    setStartId(selectedPoint.id);
  }, [selectedPoint.id]);

  const handleRoute = useCallback(() => {
    setIsCalculating(true);
    setRoute(calculateRoute(startId, destinationId, points, zones, accessibleOnly));
    setIsCalculating(false);
  }, [accessibleOnly, destinationId, points, startId, zones]);

  const handleStartChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setStartId(event.target.value);
  }, []);

  const handleDestinationChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setDestinationId(event.target.value);
  }, []);

  const handleAccessibleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setAccessibleOnly(event.target.checked);
  }, []);

  return (
    <section aria-labelledby="navigation-title" className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <h2 id="navigation-title" className="text-xl font-black text-ink">
        {text.navigation}
      </h2>

      <div className="mt-4 grid gap-3">
        <label className="grid gap-1 text-sm font-bold text-zinc-700">
          {text.from}
          <select
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-950"
            value={startId}
            onChange={handleStartChange}
          >
            {points.map((point) => (
              <option key={point.id} value={point.id}>
                {language === 'hi' ? point.hindiLabel : point.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm font-bold text-zinc-700">
          {text.to}
          <select
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-950"
            value={destinationId}
            onChange={handleDestinationChange}
          >
            {destinations.map((point) => (
              <option key={point.id} value={point.id}>
                {language === 'hi' ? point.hindiLabel : point.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm font-bold text-zinc-700">
          <input
            type="checkbox"
            className="h-4 w-4 accent-emerald-700"
            checked={accessibleOnly}
            onChange={handleAccessibleChange}
          />
          {text.accessibleRoute}
        </label>

        <button
          type="button"
          className="rounded-lg bg-emerald-700 px-4 py-3 text-sm font-black text-white hover:bg-emerald-800"
          onClick={handleRoute}
        >
          {text.findRoute}
        </button>
      </div>

      <div className="mt-4 rounded-lg border border-emerald-700 bg-emerald-50 p-3 text-emerald-950" aria-live="polite">
        {isCalculating ? (
          <LoadingSpinner label={language === 'hi' ? 'रूट बन रहा है' : 'Calculating route'} />
        ) : route ? (
          <>
            <p className="font-black">
              {text.routeReady}: {route.minutes} {text.minutes}
            </p>
            <p className="mt-1 text-sm">{routeToText(route, language)}</p>
            <p className="mt-1 text-sm">
              {route.accessible ? text.accessibleRoute : language === 'hi' ? 'Accessibility assistance required' : 'Accessibility assistance required'}
            </p>
            {route.crowdWarning && <p className="mt-1 text-sm font-bold text-rose-800">{route.crowdWarning}</p>}
          </>
        ) : (
          <EmptyState tone="warning">{language === 'hi' ? 'रूट उपलब्ध नहीं है।' : 'Route is not available.'}</EmptyState>
        )}
      </div>
    </section>
  );
}

export const NavigationPanel = memo(NavigationPanelComponent);
