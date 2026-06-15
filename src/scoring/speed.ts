import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';

const FAST_THRESHOLD = 550; // knots - faster than typical commercial
const VERY_FAST_THRESHOLD = 700;
const SUPERSONIC_THRESHOLD = 900;

const MAX_SCORE = 20;

export function scoreSpeed(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (!flight.speed || flight.speed <= 0) return results;

  if (flight.speed >= SUPERSONIC_THRESHOLD) {
    results.push({
      points: MAX_SCORE,
      reason: `Possible supersonic speed (${flight.speed} kts)`,
      category: Category.Interesting,
    });
  } else if (flight.speed >= VERY_FAST_THRESHOLD) {
    results.push({
      points: 15,
      reason: `Exceptionally fast (${flight.speed} kts)`,
      category: Category.Interesting,
    });
  } else if (flight.speed >= FAST_THRESHOLD) {
    results.push({
      points: 8,
      reason: `High speed (${flight.speed} kts)`,
      category: Category.Interesting,
    });
  }

  return results;
}
