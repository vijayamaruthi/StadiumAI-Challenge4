import { describe, expect, it } from 'vitest';
import { facilities, matchInfo, navigationPoints, baseZones } from '../data/stadium';
import type { AssistantContext, NavigationPoint, StadiumZone } from '../types';
import { processAssistantMessage } from '../utils/aiEngine';
import { analyzeCrowds } from '../utils/crowd';
import { calculateRoute } from '../utils/navigation';

const context: AssistantContext = {
  role: 'organizer',
  language: 'en',
  selectedZoneId: 'gate-a',
  zones: baseZones,
  facilities,
  navigationPoints,
  matchInfo
};

function createLargeZones(size: number): StadiumZone[] {
  return Array.from({ length: size }, (_, index) => {
    const crowdPercentage = index % 13 === 0 ? 94 : index % 5 === 0 ? 78 : 32;

    return {
      ...baseZones[index % baseZones.length],
      id: `zone-${index}`,
      name: `Zone ${index}`,
      hindiName: `ज़ोन ${index}`,
      crowdPercentage,
      crowdLevel: crowdPercentage >= 92 ? 'critical' : crowdPercentage >= 70 ? 'high' : 'low',
      staffAssigned: 4 + (index % 6),
      mapPosition: {
        x: index % 100,
        y: (index * 7) % 100
      }
    };
  });
}

function createLargeNavigationGraph(size: number): { points: NavigationPoint[]; zones: StadiumZone[] } {
  const zones = createLargeZones(size);
  const points: NavigationPoint[] = zones.map((zone, index) => ({
    id: zone.id,
    label: zone.name,
    hindiLabel: zone.hindiName,
    zoneId: zone.id,
    type: index === size - 1 ? 'exit' : 'concourse',
    accessible: true,
    neighbors: []
  }));

  points.forEach((point, index) => {
    const next = points[index + 1];
    const skip = points[index + 3];

    if (next) {
      point.neighbors.push({ to: next.id, minutes: 1, accessible: true });
    }

    if (skip) {
      point.neighbors.push({ to: skip.id, minutes: 2, accessible: true });
    }
  });

  return { points, zones };
}

describe('performance budgets', () => {
  it('returns AI responses quickly', () => {
    const startTime = performance.now();
    const response = processAssistantMessage('Where is the nearest exit?', context);
    const endTime = performance.now();

    expect(response.intent).toBe('navigation');
    expect(endTime - startTime).toBeLessThan(50);
  });

  it('calculates routes through a large navigation graph quickly', () => {
    const { points, zones } = createLargeNavigationGraph(400);
    const startTime = performance.now();
    const route = calculateRoute('zone-0', 'zone-399', points, zones, true);
    const endTime = performance.now();
    const lastPoint = route?.path[route.path.length - 1];

    expect(route).not.toBeNull();
    expect(lastPoint?.id).toBe('zone-399');
    expect(endTime - startTime).toBeLessThan(50);
  });

  it('handles large crowd data in one fast analysis pass', () => {
    const zones = createLargeZones(3000);
    const startTime = performance.now();
    const analysis = analyzeCrowds(zones, 'organizer');
    const endTime = performance.now();

    expect(analysis.highRiskZoneCount).toBeGreaterThan(0);
    expect(analysis.totalStaff).toBeGreaterThan(0);
    expect(endTime - startTime).toBeLessThan(50);
  });
});
