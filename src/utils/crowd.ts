import type { CrowdAnalysis, CrowdLevel, CrowdRecommendation, Language, StadiumZone, UserRole } from '../types';
import { getZoneName } from './format';

const zoneMapCache = new WeakMap<readonly StadiumZone[], Map<string, StadiumZone>>();

export function getCrowdLevel(percentage: number): CrowdLevel {
  if (percentage >= 92) {
    return 'critical';
  }

  if (percentage >= 70) {
    return 'high';
  }

  if (percentage >= 40) {
    return 'medium';
  }

  return 'low';
}

export function crowdPenalty(level: CrowdLevel): number {
  const penalty: Record<CrowdLevel, number> = {
    low: 0,
    medium: 2,
    high: 5,
    critical: 9
  };

  return penalty[level];
}

export function updateZoneCrowd(zone: StadiumZone, crowdPercentage: number): StadiumZone {
  const safePercentage = Math.max(0, Math.min(100, Math.round(crowdPercentage)));

  return {
    ...zone,
    crowdPercentage: safePercentage,
    crowdLevel: getCrowdLevel(safePercentage)
  };
}

export function findLeastCrowdedGate(zones: StadiumZone[]): StadiumZone | undefined {
  let leastCrowdedGate: StadiumZone | undefined;

  for (const zone of zones) {
    if (zone.type !== 'gate') {
      continue;
    }

    if (!leastCrowdedGate || zone.crowdPercentage < leastCrowdedGate.crowdPercentage) {
      leastCrowdedGate = zone;
    }
  }

  return leastCrowdedGate;
}

export function findHighestCrowdZone(zones: StadiumZone[]): StadiumZone | undefined {
  let highestCrowdZone: StadiumZone | undefined;

  for (const zone of zones) {
    if (!highestCrowdZone || zone.crowdPercentage > highestCrowdZone.crowdPercentage) {
      highestCrowdZone = zone;
    }
  }

  return highestCrowdZone;
}

export function getZoneCrowdSummary(zone: StadiumZone, language: Language): string {
  const zoneName = getZoneName(zone, language);

  if (language === 'hi') {
    return `${zoneName} पर भीड़ ${zone.crowdPercentage}% है और स्तर ${zone.crowdLevel} है।`;
  }

  return `${zoneName} is at ${zone.crowdPercentage}% capacity with a ${zone.crowdLevel} crowd level.`;
}

export function recommendCrowdActions(zones: StadiumZone[], role: UserRole): CrowdRecommendation[] {
  const leastCrowdedGate = findLeastCrowdedGate(zones);
  const recommendations: CrowdRecommendation[] = [];

  for (const zone of zones) {
    if (zone.crowdLevel !== 'high' && zone.crowdLevel !== 'critical') {
      continue;
    }

    const urgent = zone.crowdLevel === 'critical';
    const recommendedStaff = Math.max(zone.staffAssigned + (urgent ? 6 : 3), zone.staffAssigned);
    const roleAction =
      role === 'fan'
        ? `Use ${leastCrowdedGate?.name ?? 'a lower-crowd gate'} and follow steward signage.`
        : `Deploy ${recommendedStaff - zone.staffAssigned} more stewards and open overflow lanes.`;
    const hindiRoleAction =
      role === 'fan'
        ? `${leastCrowdedGate?.hindiName ?? 'कम भीड़ वाले गेट'} का उपयोग करें और steward signage का पालन करें।`
        : `${recommendedStaff - zone.staffAssigned} अतिरिक्त steward भेजें और overflow lanes खोलें।`;

    recommendations.push({
      zoneId: zone.id,
      priority: urgent ? 'urgent' : 'action',
      message: `${zone.name} needs attention at ${zone.crowdPercentage}%. ${roleAction}`,
      hindiMessage: `${zone.hindiName} पर ${zone.crowdPercentage}% भीड़ है। ${hindiRoleAction}`,
      recommendedStaff
    });
  }

  return recommendations;
}

export function createZoneMap(zones: readonly StadiumZone[]): Map<string, StadiumZone> {
  const cached = zoneMapCache.get(zones);

  if (cached) {
    return cached;
  }

  const zoneMap = new Map(zones.map((zone) => [zone.id, zone]));
  zoneMapCache.set(zones, zoneMap);
  return zoneMap;
}

export function analyzeCrowds(zones: StadiumZone[], role: UserRole): CrowdAnalysis {
  let highestCrowdZone: StadiumZone | undefined;
  let leastCrowdedGate: StadiumZone | undefined;
  let totalCrowd = 0;
  let totalStaff = 0;
  let highRiskZoneCount = 0;
  const highRiskZones: StadiumZone[] = [];

  for (const zone of zones) {
    totalCrowd += zone.crowdPercentage;
    totalStaff += zone.staffAssigned;

    if (!highestCrowdZone || zone.crowdPercentage > highestCrowdZone.crowdPercentage) {
      highestCrowdZone = zone;
    }

    if (zone.type === 'gate' && (!leastCrowdedGate || zone.crowdPercentage < leastCrowdedGate.crowdPercentage)) {
      leastCrowdedGate = zone;
    }

    if (zone.crowdLevel === 'high' || zone.crowdLevel === 'critical') {
      highRiskZoneCount += 1;
      highRiskZones.push(zone);
    }
  }

  const recommendations: CrowdRecommendation[] = highRiskZones.map((zone): CrowdRecommendation => {
    const urgent = zone.crowdLevel === 'critical';
    const recommendedStaff = zone.staffAssigned + (urgent ? 6 : 3);
    const roleAction =
      role === 'fan'
        ? `Use ${leastCrowdedGate?.name ?? 'a lower-crowd gate'} and follow steward signage.`
        : `Deploy ${recommendedStaff - zone.staffAssigned} more stewards and open overflow lanes.`;
    const hindiRoleAction =
      role === 'fan'
        ? `${leastCrowdedGate?.hindiName ?? 'कम भीड़ वाले गेट'} का उपयोग करें और steward signage का पालन करें।`
        : `${recommendedStaff - zone.staffAssigned} अतिरिक्त steward भेजें और overflow lanes खोलें।`;

    return {
      zoneId: zone.id,
      priority: urgent ? 'urgent' : 'action',
      message: `${zone.name} needs attention at ${zone.crowdPercentage}%. ${roleAction}`,
      hindiMessage: `${zone.hindiName} पर ${zone.crowdPercentage}% भीड़ है। ${hindiRoleAction}`,
      recommendedStaff
    };
  });

  return {
    highestCrowdZone,
    leastCrowdedGate,
    averageCrowd: zones.length > 0 ? Math.round(totalCrowd / zones.length) : 0,
    totalStaff,
    highRiskZoneCount,
    recommendations
  };
}

export function getCrowdTrendLabel(percentage: number, language: Language): string {
  const level = getCrowdLevel(percentage);

  const labels: Record<Language, Record<CrowdLevel, string>> = {
    en: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical'
    },
    hi: {
      low: 'कम',
      medium: 'मध्यम',
      high: 'ज्यादा',
      critical: 'गंभीर'
    }
  };

  return labels[language][level];
}
