import type { Language, StadiumZone } from '../types';

export function getZoneName(zone: StadiumZone, language: Language): string {
  return language === 'hi' ? zone.hindiName : zone.name;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
