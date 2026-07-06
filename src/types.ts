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

export type Intent =
  | 'navigation'
  | 'crowd-control'
  | 'emergency'
  | 'accessibility'
  | 'match-assistance'
  | 'staff-operations'
  | 'unknown';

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

export interface NavigationEdge {
  to: string;
  minutes: number;
  accessible: boolean;
}

export interface NavigationPoint {
  id: string;
  label: string;
  hindiLabel: string;
  zoneId: string;
  type: FacilityType | 'concourse';
  accessible: boolean;
  neighbors: NavigationEdge[];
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

export interface RouteResult {
  path: NavigationPoint[];
  minutes: number;
  crowdWarning: string | null;
  accessible: boolean;
}

export interface CrowdRecommendation {
  zoneId: string;
  priority: 'monitor' | 'action' | 'urgent';
  message: string;
  hindiMessage: string;
  recommendedStaff: number;
}

export interface IntentDetection {
  intent: Intent;
  confidence: number;
  matchedSignals: string[];
}

export interface AssistantContext {
  role: UserRole;
  language: Language;
  selectedZoneId: string;
  zones: StadiumZone[];
  facilities: Facility[];
  navigationPoints: NavigationPoint[];
  matchInfo: MatchInfo;
  accessibleRouteRequired?: boolean;
}

export interface AssistantResponse {
  intent: Intent;
  confidence: number;
  summary: string;
  recommendation: string;
  actions: string[];
  route?: RouteResult;
  severity: 'info' | 'warning' | 'critical';
  evidence: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  intent?: Intent;
  severity?: AssistantResponse['severity'];
}
