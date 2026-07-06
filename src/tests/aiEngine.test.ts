import { describe, expect, it } from 'vitest';
import { facilities, matchInfo, navigationPoints, baseZones } from '../data/stadium';
import type { AssistantContext } from '../types';
import { detectIntent, processAssistantMessage } from '../utils/aiEngine';

const context: AssistantContext = {
  role: 'organizer',
  language: 'en',
  selectedZoneId: 'gate-a',
  zones: baseZones,
  facilities,
  navigationPoints,
  matchInfo
};

describe('AI decision engine', () => {
  it('detects navigation intent and returns route guidance', () => {
    const response = processAssistantMessage('Where is the nearest exit?', context);
    const lastPoint = response.route?.path[response.route.path.length - 1];

    expect(response.intent).toBe('navigation');
    expect(lastPoint?.type).toBe('exit');
    expect(response.recommendation).toContain('route');
  });

  it('detects crowd control and recommends alternate operational action', () => {
    const response = processAssistantMessage('Crowd is high near Gate B', context);

    expect(response.intent).toBe('crowd-control');
    expect(response.severity).toBe('warning');
    expect(response.recommendation).toMatch(/Gate A|staff|Route/i);
  });

  it('prioritizes emergency help over generic navigation', () => {
    const response = processAssistantMessage('I need medical help near my seat', context);

    expect(response.intent).toBe('emergency');
    expect(response.severity).toBe('critical');
    expect(response.actions.join(' ')).toContain('Medical Bay 1');
  });

  it('supports Hindi intent signals', () => {
    const detection = detectIntent('गेट B पर भीड़ ज्यादा है');

    expect(detection.intent).toBe('crowd-control');
    expect(detection.confidence).toBeGreaterThan(0.4);
  });
});
