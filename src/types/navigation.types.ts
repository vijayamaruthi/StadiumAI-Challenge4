import type { FacilityType } from './stadium.types';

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

export interface RouteResult {
  path: NavigationPoint[];
  minutes: number;
  crowdWarning: string | null;
  accessible: boolean;
}

export interface NavigationIndex {
  pointsById: Map<string, NavigationPoint>;
  destinationOptions: NavigationPoint[];
}
