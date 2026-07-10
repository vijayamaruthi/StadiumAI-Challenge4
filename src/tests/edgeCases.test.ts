import { describe, expect, it } from 'vitest';
import { facilities, matchInfo, navigationPoints, baseZones } from '../data/stadium';
import type { AssistantContext, NavigationPoint, StadiumZone } from '../types';
import { processAssistantMessage } from '../utils/aiEngine';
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

const hindiContext: AssistantContext = {
  ...context,
  language: 'hi'
};

describe('AI assistant edge cases', () => {
  it('handles empty messages safely', () => {
    const response = processAssistantMessage('', context);

    expect(response.intent).toBe('unknown');
    expect(response.confidence).toBe(0);
    expect(response.severity).toBe('warning');
  });

  it('falls back safely for unknown questions', () => {
    const response = processAssistantMessage('Do you sell umbrellas in row twelve?', context);

    expect(response.intent).toBe('unknown');
    expect(response.recommendation).toMatch(/mention|gate|seat|restroom|medical|food|exit/i);
    expect(response.evidence.join(' ')).toContain('Intent signals: none');
  });

  it('supports Hindi navigation input', () => {
    const response = processAssistantMessage('सबसे नजदीकी निकास कहां है?', hindiContext);
    const lastPoint = response.route?.path[response.route.path.length - 1];

    expect(response.intent).toBe('navigation');
    expect(lastPoint?.type).toBe('exit');
  });

  it('prioritizes emergency questions', () => {
    const response = processAssistantMessage('Fire and injury near food court, need help now', context);

    expect(response.intent).toBe('emergency');
    expect(response.severity).toBe('critical');
    expect(response.actions.join(' ')).toMatch(/Medical|Divert|move/i);
  });
});

describe('routing edge cases', () => {
  it('returns null for invalid locations', () => {
    expect(calculateRoute('not-real', 'exit-e1', navigationPoints, baseZones, true)).toBeNull();
    expect(calculateRoute('gate-a', 'not-real', navigationPoints, baseZones, true)).toBeNull();
  });

  it('surfaces warnings when a crowded path is unavoidable', () => {
    const crowdedZones = baseZones.map((zone) =>
      zone.id === 'north-concourse' ? { ...zone, crowdPercentage: 96, crowdLevel: 'critical' as const } : zone
    );
    const route = calculateRoute('gate-a', 'food-east', navigationPoints, crowdedZones, true);

    expect(route?.crowdWarning).toContain('critical');
  });

  it('uses accessible routes when required', () => {
    const points: NavigationPoint[] = [
      {
        id: 'start',
        label: 'Start',
        hindiLabel: 'स्टार्ट',
        zoneId: 'start',
        type: 'gate',
        accessible: true,
        neighbors: [
          { to: 'stairs', minutes: 1, accessible: false },
          { to: 'ramp', minutes: 2, accessible: true }
        ]
      },
      {
        id: 'stairs',
        label: 'Stairs',
        hindiLabel: 'सीढ़ियां',
        zoneId: 'stairs',
        type: 'concourse',
        accessible: false,
        neighbors: [{ to: 'exit', minutes: 1, accessible: true }]
      },
      {
        id: 'ramp',
        label: 'Ramp',
        hindiLabel: 'रैंप',
        zoneId: 'ramp',
        type: 'accessibility',
        accessible: true,
        neighbors: [{ to: 'exit', minutes: 2, accessible: true }]
      },
      {
        id: 'exit',
        label: 'Exit',
        hindiLabel: 'निकास',
        zoneId: 'exit',
        type: 'exit',
        accessible: true,
        neighbors: []
      }
    ];
    const zones: StadiumZone[] = points.map((point, index) => ({
      id: point.zoneId,
      name: point.label,
      hindiName: point.hindiLabel,
      type: point.id === 'start' ? 'gate' : point.id === 'ramp' ? 'accessibility' : point.id === 'exit' ? 'exit' : 'concourse',
      crowdPercentage: 20 + index,
      crowdLevel: 'low',
      capacity: 100,
      staffAssigned: 1,
      accessible: point.accessible,
      mapPosition: { x: index * 10, y: index * 10 }
    }));

    const route = calculateRoute('start', 'exit', points, zones, true);

    expect(route?.path.map((point) => point.id)).toEqual(['start', 'ramp', 'exit']);
    expect(route?.accessible).toBe(true);
  });
});

describe('security edge cases', () => {
  it('sanitizes script-shaped input before assistant processing', () => {
    const response = processAssistantMessage('<script>alert(1)</script> Where is the nearest exit?', context);

    expect(response.intent).toBe('navigation');
    expect(response.recommendation).not.toContain('<script>');
    expect(response.evidence.join(' ')).not.toContain('<script>');
  });

  it('rejects malformed short input safely', () => {
    const response = processAssistantMessage('\u0000\u0001', context);

    expect(response.intent).toBe('unknown');
    expect(response.severity).toBe('warning');
    expect(response.evidence.join(' ')).toMatch(/short|Invalid/i);
  });
});
