import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';

const TYPICAL_CRUISE_ALTITUDES: Record<string, [number, number]> = {
  // [minTypical, maxTypical] in feet
  DEFAULT: [25000, 42000],
  LIGHT: [5000, 25000],
  HELICOPTER: [0, 10000],
  FIGHTER: [15000, 55000],
  SURVEILLANCE: [40000, 70000],
};

const HIGH_ALTITUDE_TYPES = new Set(['U2', 'RQ4', 'GLBL', 'WB57', 'ER2']);
const LOW_ALTITUDE_TYPES = new Set(['H60', 'H47', 'H64', 'AH1', 'V22']);

const MAX_SCORE = 20;

export function scoreAltitude(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (flight.altitude === undefined || flight.altitude <= 0) return results;

  const type = flight.aircraftType?.toUpperCase() || '';

  let range = TYPICAL_CRUISE_ALTITUDES.DEFAULT;
  if (HIGH_ALTITUDE_TYPES.has(type)) {
    range = TYPICAL_CRUISE_ALTITUDES.SURVEILLANCE;
  } else if (LOW_ALTITUDE_TYPES.has(type)) {
    range = TYPICAL_CRUISE_ALTITUDES.HELICOPTER;
  }

  // Unusually high
  if (flight.altitude > range[1] + 5000) {
    const excess = flight.altitude - range[1];
    const score = Math.min(MAX_SCORE, Math.floor(excess / 2000) * 5);
    if (score > 0) {
      results.push({
        points: score,
        reason: `Unusually high altitude (${flight.altitude.toLocaleString()} ft)`,
        category: Category.Interesting,
      });
    }
  }

  // Unusually low for a jet at cruise (not near airport)
  if (flight.altitude < range[0] - 10000 && flight.speed && flight.speed > 250) {
    const deficit = range[0] - flight.altitude;
    const score = Math.min(MAX_SCORE, Math.floor(deficit / 3000) * 5);
    if (score > 0) {
      results.push({
        points: score,
        reason: `Unusually low altitude for speed (${flight.altitude.toLocaleString()} ft at ${flight.speed} kts)`,
        category: Category.Interesting,
      });
    }
  }

  return results;
}
