import { describe, expect, it } from 'vitest';
import { navigationPoints, baseZones } from '../data/stadium';
import { calculateRoute, routeToText } from '../utils/navigation';

describe('navigation logic', () => {
  it('calculates an accessible route between venue points', () => {
    const route = calculateRoute('gate-a', 'section-122', navigationPoints, baseZones, true);

    expect(route).not.toBeNull();
    expect(route?.accessible).toBe(true);
    expect(route?.minutes).toBeGreaterThan(0);
  });

  it('penalizes high-crowd zones when selecting a route', () => {
    const route = calculateRoute('gate-a', 'exit-e2', navigationPoints, baseZones, true);
    const routeIds = route?.path.map((point) => point.id) ?? [];

    expect(routeIds).not.toContain('gate-b');
  });

  it('formats Hindi route labels', () => {
    const route = calculateRoute('gate-a', 'exit-e1', navigationPoints, baseZones, true);

    expect(route && routeToText(route, 'hi')).toContain('गेट A');
  });
});
