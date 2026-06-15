import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';
import { SQUAWK_EMERGENCY } from '@/shared/constants';

export function scoreEmergencies(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (!flight.squawk) return results;

  const emergency = SQUAWK_EMERGENCY[flight.squawk as keyof typeof SQUAWK_EMERGENCY];

  if (emergency) {
    results.push({
      points: emergency.score,
      reason: `Emergency squawk ${flight.squawk} (${emergency.meaning})`,
      category: Category.Emergency,
    });
  }

  return results;
}
