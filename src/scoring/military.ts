import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';
import militaryData from '@/data/military.json';

const callsignPrefixes = militaryData.callsignPrefixes;
const callsignPatterns = militaryData.callsignPatterns.map((p) => new RegExp(p, 'i'));
const operators = new Set(militaryData.operators.map((o) => o.toLowerCase()));
const militaryTypes = new Set(militaryData.aircraftTypes.map((t) => t.toUpperCase()));
const MILITARY_SCORE = militaryData.score;

export function scoreMilitary(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];
  let isMilitary = false;

  // Check callsign prefixes
  if (flight.callsign) {
    const upper = flight.callsign.toUpperCase();

    for (const prefix of callsignPrefixes) {
      if (upper.startsWith(prefix)) {
        results.push({
          points: MILITARY_SCORE,
          reason: `Military callsign (${flight.callsign})`,
          category: Category.Military,
        });
        isMilitary = true;
        break;
      }
    }

    // Check regex patterns if prefix didn't match
    if (!isMilitary) {
      for (const pattern of callsignPatterns) {
        if (pattern.test(flight.callsign)) {
          results.push({
            points: MILITARY_SCORE,
            reason: `Military callsign pattern (${flight.callsign})`,
            category: Category.Military,
          });
          isMilitary = true;
          break;
        }
      }
    }
  }

  // Check operator
  if (!isMilitary && flight.operator) {
    if (operators.has(flight.operator.toLowerCase())) {
      results.push({
        points: MILITARY_SCORE,
        reason: `Military operator (${flight.operator})`,
        category: Category.Military,
      });
      isMilitary = true;
    }
  }

  // Check aircraft type (lower score if only indicator)
  if (!isMilitary && flight.aircraftType) {
    if (militaryTypes.has(flight.aircraftType.toUpperCase())) {
      results.push({
        points: Math.floor(MILITARY_SCORE * 0.6),
        reason: `Military aircraft type (${flight.aircraftType})`,
        category: Category.Military,
      });
    }
  }

  return results;
}
