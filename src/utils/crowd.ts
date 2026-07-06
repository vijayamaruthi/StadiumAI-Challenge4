import type { CrowdLevel, CrowdRecommendation, Language, StadiumZone, UserRole } from '../types';
import { getZoneName } from './format';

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
  return zones
    .filter((zone) => zone.type === 'gate')
    .sort((a, b) => a.crowdPercentage - b.crowdPercentage)[0];
}

export function findHighestCrowdZone(zones: StadiumZone[]): StadiumZone | undefined {
  return [...zones].sort((a, b) => b.crowdPercentage - a.crowdPercentage)[0];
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

  return zones
    .filter((zone) => zone.crowdLevel === 'high' || zone.crowdLevel === 'critical')
    .map((zone) => {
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

      return {
        zoneId: zone.id,
        priority: urgent ? 'urgent' : 'action',
        message: `${zone.name} needs attention at ${zone.crowdPercentage}%. ${roleAction}`,
        hindiMessage: `${zone.hindiName} पर ${zone.crowdPercentage}% भीड़ है। ${hindiRoleAction}`,
        recommendedStaff
      };
    });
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
