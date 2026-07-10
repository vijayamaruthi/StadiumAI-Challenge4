import type { Facility, FacilityType, Language, NavigationIndex, NavigationPoint, RouteResult, StadiumZone } from '../types';
import { createZoneMap, crowdPenalty } from './crowd';

interface QueueItem {
  id: string;
  distance: number;
}

const navigationIndexCache = new WeakMap<readonly NavigationPoint[], NavigationIndex>();
const queryIndexCache = new WeakMap<readonly NavigationPoint[], Array<{ point: NavigationPoint; labels: string[] }>>();

function createQueryIndex(points: readonly NavigationPoint[]): Array<{ point: NavigationPoint; labels: string[] }> {
  const cached = queryIndexCache.get(points);

  if (cached) {
    return cached;
  }

  const index = points.map((point) => ({
    point,
    labels: [point.id, point.label, point.hindiLabel].map((label) => label.toLowerCase())
  }));

  queryIndexCache.set(points, index);
  return index;
}

function pushQueue(queue: QueueItem[], item: QueueItem): void {
  queue.push(item);
  let index = queue.length - 1;

  while (index > 0) {
    const parentIndex = Math.floor((index - 1) / 2);

    if (queue[parentIndex].distance <= item.distance) {
      break;
    }

    queue[index] = queue[parentIndex];
    index = parentIndex;
  }

  queue[index] = item;
}

function popQueue(queue: QueueItem[]): QueueItem | undefined {
  const first = queue[0];
  const last = queue.pop();

  if (!first || !last) {
    return first;
  }

  if (queue.length === 0) {
    return first;
  }

  let index = 0;

  while (true) {
    const leftIndex = index * 2 + 1;
    const rightIndex = leftIndex + 1;

    if (leftIndex >= queue.length) {
      break;
    }

    const smallerChildIndex =
      rightIndex < queue.length && queue[rightIndex].distance < queue[leftIndex].distance ? rightIndex : leftIndex;

    if (queue[smallerChildIndex].distance >= last.distance) {
      break;
    }

    queue[index] = queue[smallerChildIndex];
    index = smallerChildIndex;
  }

  queue[index] = last;
  return first;
}

export function createNavigationIndex(points: readonly NavigationPoint[]): NavigationIndex {
  const cached = navigationIndexCache.get(points);

  if (cached) {
    return cached;
  }

  const index = {
    pointsById: new Map(points.map((point) => [point.id, point])),
    destinationOptions: points.filter((point) => point.type !== 'concourse')
  };

  navigationIndexCache.set(points, index);
  return index;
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

  for (const point of points) {
    if (point.zoneId === facility.zoneId) {
      return point;
    }
  }

  return undefined;
}

export function findPointByQuery(query: string, points: NavigationPoint[]): NavigationPoint | undefined {
  const normalized = query.toLowerCase();

  return createQueryIndex(points).find(({ labels }) => labels.some((label) => normalized.includes(label)))?.point;
}

export function calculateRoute(
  startId: string,
  destinationId: string,
  points: NavigationPoint[],
  zones: StadiumZone[],
  accessibleRequired = false
): RouteResult | null {
  const { pointsById } = createNavigationIndex(points);
  const zonesById = createZoneMap(zones);
  const start = pointsById.get(startId);
  const destination = pointsById.get(destinationId);

  if (!start || !destination) {
    return null;
  }

  const distances = new Map<string, number>();
  const previous = new Map<string, string | null>();
  const visited = new Set<string>();
  const queue: QueueItem[] = [];

  points.forEach((point) => {
    distances.set(point.id, Number.POSITIVE_INFINITY);
    previous.set(point.id, null);
  });
  distances.set(start.id, 0);
  pushQueue(queue, { id: start.id, distance: 0 });

  while (queue.length > 0) {
    const currentItem = popQueue(queue);
    const currentId = currentItem?.id;

    if (!currentId || visited.has(currentId)) {
      continue;
    }

    visited.add(currentId);

    if (currentId === destination.id) {
      break;
    }

    const current = pointsById.get(currentId);
    if (!current) {
      continue;
    }

    current.neighbors.forEach((edge) => {
      if (visited.has(edge.to)) {
        return;
      }

      const nextPoint = pointsById.get(edge.to);
      if (!nextPoint) {
        return;
      }

      if (accessibleRequired && (!edge.accessible || !nextPoint.accessible)) {
        return;
      }

      const nextZone = zonesById.get(nextPoint.zoneId);
      const penalty = nextZone ? crowdPenalty(nextZone.crowdLevel) : 0;
      const accessiblePenalty = nextPoint.accessible ? 0 : 10;
      const alternativeDistance =
        (distances.get(currentId) ?? Number.POSITIVE_INFINITY) + edge.minutes + penalty + accessiblePenalty;

      if (alternativeDistance < (distances.get(edge.to) ?? Number.POSITIVE_INFINITY)) {
        distances.set(edge.to, alternativeDistance);
        previous.set(edge.to, currentId);
        pushQueue(queue, { id: edge.to, distance: alternativeDistance });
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
    .map((id) => pointsById.get(id))
    .filter((point): point is NavigationPoint => Boolean(point));

  const rawMinutes = path.slice(1).reduce((total, point, index) => {
    const from = path[index];
    const edge = from.neighbors.find((candidate) => candidate.to === point.id);
    return total + (edge?.minutes ?? 0);
  }, 0);

  const crowdedZone = path
    .map((point) => zonesById.get(point.zoneId))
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
  return createNavigationIndex(points).destinationOptions;
}
