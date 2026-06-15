import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';
import vipData from '@/data/vip.json';

const callsigns = vipData.callsigns as Record<string, { name: string; score: number }>;
const callsignPrefixes = vipData.callsignPrefixes;
const vipOperators = vipData.operators;
const vipAircraftTypes = vipData.aircraftTypes as Record<string, { name: string; score: number }>;

export function scoreVIP(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  // Exact callsign match
  if (flight.callsign) {
    const upper = flight.callsign.toUpperCase().replace(/\s/g, '');
    const match = callsigns[upper];

    if (match) {
      results.push({
        points: match.score,
        reason: match.name,
        category: Category.VIP,
      });
      return results;
    }

    // Prefix match
    for (const { prefix, name, score } of callsignPrefixes) {
      if (upper.startsWith(prefix.toUpperCase())) {
        results.push({
          points: score,
          reason: `${name} (${flight.callsign})`,
          category: Category.VIP,
        });
        break;
      }
    }
  }

  // Operator match
  if (flight.operator) {
    const opLower = flight.operator.toLowerCase();
    for (const { name, score } of vipOperators) {
      if (opLower.includes(name.toLowerCase())) {
        results.push({
          points: score,
          reason: `${name} flight`,
          category: Category.VIP,
        });
        break;
      }
    }
  }

  // Aircraft type match
  if (flight.aircraftType) {
    const type = flight.aircraftType.toUpperCase();
    const typeMatch = vipAircraftTypes[type];
    if (typeMatch) {
      results.push({
        points: typeMatch.score,
        reason: typeMatch.name,
        category: Category.VIP,
      });
    }
  }

  return results;
}
