import type { Facility, FacilityType, Language, NavigationPoint, RouteResult, StadiumZone } from '../types';
import { crowdPenalty } from './crowd';

function findPoint(id: string, points: NavigationPoint[]): NavigationPoint | undefined {
  return points.find((point) => point.id === id);
}

function zoneForPoint(point: NavigationPoint, zones: StadiumZone[]): StadiumZone | undefined {
  return zones.find((zone) => zone.id === point.zoneId);
}

export function findFacilityByType(type: FacilityType, facilities: Facility[]): Facility | undefined {
  return facilities.find((facility) => facility.type === type);
}

export function findNavigationPointForFacility(
  facility: Facility | undefined,
  points: NavigationPoint[]
): NavigationPoint | undefined {
  if (!facility) {
    return undefined;
  }

  return points.find((point) => point.zoneId === facility.zoneId);
}

export function findPointByQuery(query: string, points: NavigationPoint[]): NavigationPoint | undefined {
  const normalized = query.toLowerCase();

  return points.find((point) => {
    const labels = [point.id, point.label, point.hindiLabel].map((value) => value.toLowerCase());
    return labels.some((label) => normalized.includes(label));
  });
}

export function calculateRoute(
  startId: string,
  destinationId: string,
  points: NavigationPoint[],
  zones: StadiumZone[],
  accessibleRequired = false
): RouteResult | null {
  const start = findPoint(startId, points);
  const destination = findPoint(destinationId, points);

  if (!start || !destination) {
    return null;
  }

  const distances = new Map<string, number>();
  const previous = new Map<string, string | null>();
  const unvisited = new Set(points.map((point) => point.id));

  points.forEach((point) => {
    distances.set(point.id, Number.POSITIVE_INFINITY);
    previous.set(point.id, null);
  });
  distances.set(start.id, 0);

  while (unvisited.size > 0) {
    const currentId = [...unvisited].sort(
      (a, b) => (distances.get(a) ?? Number.POSITIVE_INFINITY) - (distances.get(b) ?? Number.POSITIVE_INFINITY)
    )[0];

    if (!currentId || (distances.get(currentId) ?? Number.POSITIVE_INFINITY) === Number.POSITIVE_INFINITY) {
      break;
    }

    unvisited.delete(currentId);

    if (currentId === destination.id) {
      break;
    }

    const current = findPoint(currentId, points);
    if (!current) {
      continue;
    }

    current.neighbors.forEach((edge) => {
      if (!unvisited.has(edge.to)) {
        return;
      }

      const nextPoint = findPoint(edge.to, points);
      if (!nextPoint) {
        return;
      }

      if (accessibleRequired && (!edge.accessible || !nextPoint.accessible)) {
        return;
      }

      const nextZone = zoneForPoint(nextPoint, zones);
      const penalty = nextZone ? crowdPenalty(nextZone.crowdLevel) : 0;
      const accessiblePenalty = nextPoint.accessible ? 0 : 10;
      const alternativeDistance =
        (distances.get(currentId) ?? Number.POSITIVE_INFINITY) + edge.minutes + penalty + accessiblePenalty;

      if (alternativeDistance < (distances.get(edge.to) ?? Number.POSITIVE_INFINITY)) {
        distances.set(edge.to, alternativeDistance);
        previous.set(edge.to, currentId);
      }
    });
  }

  if ((distances.get(destination.id) ?? Number.POSITIVE_INFINITY) === Number.POSITIVE_INFINITY) {
    return null;
  }

  const pathIds: string[] = [];
  let cursor: string | null = destination.id;

  while (cursor) {
    pathIds.unshift(cursor);
    cursor = previous.get(cursor) ?? null;
  }

  const path = pathIds
    .map((id) => findPoint(id, points))
    .filter((point): point is NavigationPoint => Boolean(point));

  const rawMinutes = path.slice(1).reduce((total, point, index) => {
    const from = path[index];
    const edge = from.neighbors.find((candidate) => candidate.to === point.id);
    return total + (edge?.minutes ?? 0);
  }, 0);

  const crowdedZone = path
    .map((point) => zoneForPoint(point, zones))
    .find((zone) => zone?.crowdLevel === 'high' || zone?.crowdLevel === 'critical');

  return {
    path,
    minutes: rawMinutes,
    crowdWarning: crowdedZone ? `${crowdedZone.name} is currently ${crowdedZone.crowdLevel}.` : null,
    accessible: path.every((point) => point.accessible)
  };
}

export function routeToText(route: RouteResult, language: Language): string {
  return route.path.map((point) => (language === 'hi' ? point.hindiLabel : point.label)).join(' -> ');
}

export function listDestinationOptions(points: NavigationPoint[]): NavigationPoint[] {
  return points.filter((point) => point.type !== 'concourse');
}
