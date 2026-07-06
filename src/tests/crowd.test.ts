import { describe, expect, it } from 'vitest';
import { baseZones } from '../data/stadium';
import { findLeastCrowdedGate, getCrowdLevel, recommendCrowdActions, updateZoneCrowd } from '../utils/crowd';

describe('crowd recommendation logic', () => {
  it('maps crowd percentage to safety levels', () => {
    expect(getCrowdLevel(20)).toBe('low');
    expect(getCrowdLevel(55)).toBe('medium');
    expect(getCrowdLevel(80)).toBe('high');
    expect(getCrowdLevel(95)).toBe('critical');
  });

  it('finds lower-crowd gates for routing', () => {
    const gate = findLeastCrowdedGate(baseZones);

    expect(gate?.id).toBe('gate-a');
  });

  it('creates staff recommendations for high crowd areas', () => {
    const recommendations = recommendCrowdActions(baseZones, 'staff');

    expect(recommendations.some((item) => item.zoneId === 'gate-b')).toBe(true);
    expect(recommendations[0].recommendedStaff).toBeGreaterThan(0);
  });

  it('safely clamps simulated crowd updates', () => {
    const updated = updateZoneCrowd(baseZones[0], 140);

    expect(updated.crowdPercentage).toBe(100);
    expect(updated.crowdLevel).toBe('critical');
  });
});
