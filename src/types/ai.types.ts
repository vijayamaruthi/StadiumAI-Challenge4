import type { Facility, Language, MatchInfo, StadiumZone, UserRole } from './stadium.types';
import type { NavigationPoint, RouteResult } from './navigation.types';

export type Intent =
  | 'navigation'
  | 'crowd-control'
  | 'emergency'
  | 'accessibility'
  | 'match-assistance'
  | 'staff-operations'
  | 'unknown';

export type AISeverity = 'info' | 'warning' | 'critical';

export interface IntentDetection {
  intent: Intent;
  confidence: number;
  matchedSignals: string[];
}

export interface AIResponse {
  intent: Intent;
  confidence: number;
  severity: AISeverity;
  recommendation: string;
  evidence: string[];
  timestamp: string;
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

export interface AssistantResponse extends AIResponse {
  summary: string;
  actions: string[];
  route?: RouteResult;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  intent?: Intent;
  severity?: AISeverity;
}
