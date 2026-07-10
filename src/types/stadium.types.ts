export type Language = 'en' | 'hi';

export type UserRole = 'fan' | 'staff' | 'organizer' | 'volunteer';

export type CrowdLevel = 'low' | 'medium' | 'high' | 'critical';

export type ZoneType =
  | 'gate'
  | 'concourse'
  | 'section'
  | 'facility'
  | 'medical'
  | 'food'
  | 'restroom'
  | 'exit'
  | 'accessibility';

export type FacilityType =
  | 'gate'
  | 'seat'
  | 'restroom'
  | 'medical'
  | 'food'
  | 'exit'
  | 'accessibility'
  | 'information';

export interface StadiumZone {
  id: string;
  name: string;
  hindiName: string;
  type: ZoneType;
  crowdPercentage: number;
  crowdLevel: CrowdLevel;
  capacity: number;
  staffAssigned: number;
  accessible: boolean;
  mapPosition: {
    x: number;
    y: number;
  };
}

export interface Facility {
  id: string;
  name: string;
  hindiName: string;
  type: FacilityType;
  zoneId: string;
  accessible: boolean;
  description: string;
  hindiDescription: string;
}

export interface MatchInfo {
  homeTeam: string;
  awayTeam: string;
  kickoff: string;
  venue: string;
  status: string;
  attendance: number;
  nextUpdate: string;
}

export interface CrowdRecommendation {
  zoneId: string;
  priority: 'monitor' | 'action' | 'urgent';
  message: string;
  hindiMessage: string;
  recommendedStaff: number;
}

export interface CrowdAnalysis {
  highestCrowdZone?: StadiumZone;
  leastCrowdedGate?: StadiumZone;
  averageCrowd: number;
  totalStaff: number;
  highRiskZoneCount: number;
  recommendations: CrowdRecommendation[];
}
