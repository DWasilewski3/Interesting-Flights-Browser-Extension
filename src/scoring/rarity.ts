import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';
import aircraftData from '@/data/aircraft.json';

const rarityMap = aircraftData.rarity as Record<string, number>;
const UNKNOWN_BONUS = aircraftData.unknownBonus;

export function scoreRarity(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (!flight.aircraftType) {
    return results;
  }

  const type = flight.aircraftType.toUpperCase();
  const score = rarityMap[type];

  if (score !== undefined && score > 0) {
    results.push({
      points: score,
      reason: `Rare aircraft type (${flight.aircraftType})`,
      category: Category.Rare,
    });
  } else if (score === undefined) {
    // Unknown aircraft type gets a moderate bonus
    results.push({
      points: UNKNOWN_BONUS,
      reason: `Unknown aircraft type (${flight.aircraftType})`,
      category: Category.Interesting,
    });
  }

  return results;
}
