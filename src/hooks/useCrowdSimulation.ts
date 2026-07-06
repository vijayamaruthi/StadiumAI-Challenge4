import { useEffect, useState } from 'react';
import type { StadiumZone } from '../types';
import { updateZoneCrowd } from '../utils/crowd';

const deltas = [3, -2, 4, -1, 2, -3, 5, -2];

export function useCrowdSimulation(initialZones: StadiumZone[], enabled: boolean): StadiumZone[] {
  const [zones, setZones] = useState<StadiumZone[]>(initialZones);

  useEffect(() => {
    setZones(initialZones);
  }, [initialZones]);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    let tick = 0;
    const intervalId = window.setInterval(() => {
      setZones((currentZones) =>
        currentZones.map((zone, index) => {
          const direction = zone.type === 'gate' || zone.type === 'food' ? 1 : 0;
          const nextValue = zone.crowdPercentage + deltas[(tick + index) % deltas.length] + direction;
          return updateZoneCrowd(zone, nextValue);
        })
      );
      tick += 1;
    }, 6500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [enabled]);

  return zones;
}
